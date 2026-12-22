# 前端数据层设计（Day 052 产出）

> 适用范围：React 19 + TanStack Query 5 + TypeScript 7 的中大型 SPA。
> 目标：组件不碰 URL / HTTP 状态码 / DTO 字段；错误可分类、可重试、可上报；取消可传递；每层可单测。

## 1. 分层与依赖方向

```
UI 组件
  └─ Query 层：queryOptions / useQuery / useMutation
      └─ API 模块：tasksApi（URL、参数、DTO 映射、领域类型）
          └─ HTTP Client：baseURL、headers、auth、JSON、timeout、错误归一化
              └─ 服务端
```

依赖只能向下：

| 层 | 负责 | 不负责 |
|---|---|---|
| UI | 渲染、交互、展示错误文案 | URL、状态码、DTO 字段 |
| Query 层 | key、缓存、重试 predicate、失效、乐观更新 | 拼 URL、解析响应 |
| API 模块 | 路径/参数、DTO 运行时校验、DTO → 领域模型 | React、缓存生命周期 |
| HTTP Client | 传输、headers、token、超时、取消、错误归一化 | 业务字段、React/Query |

约束：client 是纯 TypeScript，不 import React / TanStack Query；`fetchImpl` 可注入，便于 mock 与测试。

## 2. HTTP Client 契约

```ts
const timeoutSignal = AbortSignal.timeout(timeoutMs)
const signal = userSignal
  ? AbortSignal.any([userSignal, timeoutSignal])
  : timeoutSignal
```

- 请求头：`Accept: application/json`、`X-Request-Id`、有 token 时 `Authorization: Bearer ...`；有 body 时 `Content-Type: application/json`。
- token 用 getter 每次请求读取，避免刷新后仍用旧 token。
- 响应处理：
  - `!response.ok` → 安全读取错误体（`text` → `JSON.parse`，失败 fallback）→ 抛 `ApiError`。
  - `204` / 空 body → `undefined`。
  - JSON 解析失败 → `ApiError({ kind: 'parse' })`。
- 取消与超时：
  - 超时用 `AbortSignal.timeout`，不要只 `setTimeout`（不会中断请求）。
  - catch 中先判断 `timeoutSignal.aborted` → `timeout`；再判断 `userSignal.aborted` / `AbortError` → `abort`；再 `ApiError`；其余 → `network`。

## 3. 错误分类与重试

| kind | 触发 | 可重试 | UI |
|---|---|---|---|
| `abort` | 用户 / Query 取消 | 否 | 静默，不显示错误 |
| `timeout` | `AbortSignal.timeout` | 是 | 「请求超时」+ 重试 |
| `network` | fetch reject / 离线 | 是 | 「网络异常」+ 重试 |
| `http` | 5xx；无业务体的 4xx | 5xx 是，4xx 否 | 通用错误 / 重试 |
| `business` | 4xx + `{ code, message, details }` | 否 | 业务 message / 字段错误 |
| `parse` | 响应不是合法 JSON | 否 | 上报，通用错误 |
| `contract` | DTO 校验失败 | 否 | 上报，通用错误 |

- `ApiError` 字段：`kind / status / code / details / requestId / retryable / cause`。
- retry 放在 **Query 层**（`queryOptions` 或 QueryClient 默认值），不在 client 里重试：
  ```ts
  retry: (failureCount, error) =>
    isApiError(error) && error.retryable && failureCount < 2
  ```
- 4xx 业务错误重试不会变好；mutation 默认不重试（非幂等），要重试必须保证接口幂等（幂等键）。

## 4. DTO 与领域模型

- API 模块边界做运行时校验：`isTaskDto` 逐字段检查（类型、枚举、日期可解析）；`as TaskDto` 只是编译期断言，运行时不做任何检查。
- 校验失败抛 `ApiError({ kind: 'contract', details })`，不重试，带 requestId 上报。
- DTO → 领域模型映射只做一次：`completed: 0|1` → `boolean`，`updated_at: string` → `updatedAt: number`；组件不接触 snake_case。
- DTO 类型只在 API 模块内部；导出领域类型给 UI / store / 测试。

```ts
function parseTaskDto(value: unknown): TaskDto {
  if (!isTaskDto(value)) {
    throw new ApiError({ kind: 'contract', message: '任务 DTO 校验失败', details: { value } })
  }
  return value
}
```

## 5. Query 接入约定

- key factory 统一管理前缀：`taskKeys.all / lists() / list(filter) / detail(id)`。
- `queryOptions` 复用 key + queryFn + staleTime + retry：
  ```ts
  taskQueries.list(filter) // useQuery / prefetchQuery / ensureQueryData 共用
  ```
- Query 的 `signal` 一路透传：`useQuery` → `queryFn({ signal })` → `tasksApi.list(filter, signal)` → client → fetch；client 再与 timeout 组合。
- 取消：`cancelQueries` / 切换 key / 卸载后 Query 变 inactive；consuming signal 才会真正 abort；`abort` 不显示成错误。
- 写操作：mutation 成功 `invalidateQueries({ queryKey: taskKeys.all })` 或 `setQueryData` 精准更新；失败保留草稿并展示业务错误。
- 乐观更新五步：`cancelQueries → 快照 → setQueryData → onError 回滚 → onSettled invalidate`。

## 6. 鉴权、日志与 SSR

- 鉴权：token 读取放 client 的 `getToken`；401 刷新 token 建议在 client 上层统一处理，并发 401 只刷新一次并重放请求。
- 日志 / 监控：`X-Request-Id` 透传；`ApiError.requestId` 上报；`abort` 不计入错误率；按 `kind` / `status` / `code` 聚合。
- SSR：每请求新建 QueryClient；token/cookie 从请求上下文读取，不要在模块级缓存；服务端预取后 `dehydrate`，客户端 `HydrationBoundary`；`staleTime > 0` 避免水合后立刻重取。
- 环境：`baseUrl` 来自环境变量，按环境注入；不要让组件拼 URL。

## 7. 团队规范（建议）

1. 组件 / 页面禁止直接调用 `fetch` / axios；统一走 API 模块 + Query 层。
2. 所有接口响应在 API 模块做运行时校验（zod / 手写 guard / OpenAPI 生成），禁止裸 `as`。
3. 错误只抛 `ApiError`；UI 按 `kind` 处理，不比较状态码字符串；`abort` 静默。
4. 只有可重试错误才重试；mutation 默认不重试，要重试必须幂等。
5. 每类资源使用统一 key factory；失效按资源族前缀执行，精确操作使用 `exact: true`。

## 8. 反模式

- `as TaskDto` 代替运行时校验。
- 组件里直接 `fetch` / 拼 URL / 读 `response.status`。
- 不检查 `response.ok`：4xx / 5xx 被当成功数据缓存。
- 只 `setTimeout` 不 abort：超时后请求仍运行，结果可能写回缓存。
- 把 `AbortError` 当普通错误提示。
- 所有错误都重试；mutation 盲目重试。
- DTO 直接存进 Zustand / Query；服务端字段改名穿透全应用。
- client 里 import React / Query，无法在 Node / SSR / 单测复用。

## 9. Vue / Nuxt 对照

| Vue / Nuxt | React | 说明 |
|---|---|---|
| axios 实例 + interceptors | `createHttpClient` + 组合函数 | axios 内建拦截器；fetch client 自己组合 auth / 日志 / 错误 |
| `ofetch` / Nuxt `$fetch` | typed client + `ApiError` | `$fetch` 自带 SSR、解析、错误；React 侧通常自己封装 |
| Pinia action 里 `$fetch` + 手写 loading | API 模块 + Query 层 | Pinia 管客户端状态；服务端副本交给 Query |
| Vue Query `queryOptions` | TanStack Query `queryOptions` | 同一套 key / fn 复用思路 |
| `onCleanup` / AbortController | Query `signal` + `AbortSignal.any` | 都靠 AbortSignal，Query 自动在取消时 abort |

## 10. 面试速答

- **如何设计 API Client？** 分层（UI → Query → API → Client）；client 管传输、headers、token、超时、取消、错误归一化；API 模块管路径、DTO 校验与映射；retry 在 Query 层。
- **fetch vs axios？** fetch 原生、轻量、需自己处理 `response.ok`、超时、取消、错误归一化；axios 内建拦截器、超时、错误对象，但增加体积与抽象。
- **如何取消与超时？** `AbortController` + `AbortSignal.timeout` + `AbortSignal.any`；先判 `timeoutSignal.aborted`，再判用户取消；透传 signal 才真正取消。
- **哪些错误可重试？** timeout / network / 5xx（GET）；4xx 业务错误、parse、contract、abort 不重试；mutation 默认不重试。
- **DTO 为什么要分开？** 隔离服务端契约变化；运行时校验拦住坏数据；映射一次，组件不碰 snake_case / 0|1。
- **401 刷新 token 放哪？** client 上层统一处理；并发 401 只刷新一次，其余请求等待后重放。
