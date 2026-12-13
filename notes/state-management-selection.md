# 状态管理选型报告 · Admin 订单工作台

> 对应课时：048 · 周复盘 | 起草：2026-12-12
> 状态：已定稿（Claude 起草，用户审阅确认 2026-12-12）
> 目标：给团队一份可执行的选型报告，而不是库的 API 清单。

## 1. 场景约束

- 订单列表：关键词、状态、日期范围、分页、排序、列显隐
- 订单详情抽屉：打开/关闭、当前订单、备注草稿
- 批量操作：选中行、导出、批量更新状态
- 实时更新：WebSocket 推送订单状态
- 退款向导：`idle → reviewing → submitting → success | failed`，金额 guard、失败重试
- 全局：当前用户/角色、主题、侧边栏折叠、通知
- 分享：筛选、分页、排序可通过链接分享；刷新保留
- 权限：不同角色看到不同操作

## 2. 状态清单与决策表

| # | 状态 | 分类 | 权威 | 生命周期 | 读取范围 | 存放位置 | 理由 / 反模式 |
|---|---|---|---|---|---|---|---|
| 1 | 关键词输入草稿 | 表单 / 局部 UI | 用户输入 | 输入组件挂载期间 | `SearchInput` | 本地 `useState` | 逐键变化，不能每字符写 URL；提交或防抖后再写 URL |
| 2 | 已提交关键词 | URL | 地址栏 | 路由 | 列表 / Query | URL search params | 可分享、刷新保留、前进后退；不能由输入框字符派生 |
| 3 | 状态筛选、日期范围 | URL | 地址栏 | 路由 | 列表 / Query | URL | 同上；非法值回退默认；筛选变化重置 `page` |
| 4 | 分页 `page` / `pageSize` | URL | 地址栏 | 路由 | 列表 / Query | URL | 可分享；`pageSize` 变化也重置 `page` |
| 5 | 排序 `sort` / `order` | URL | 地址栏 | 路由 | 列表 / Query | URL | 可分享；与后端参数一致；排序变化是否重置页码按产品定 |
| 6 | 订单列表 + 分页元数据 + loading/error | 服务端 | 服务端 | Query 缓存生命周期 | 列表页 | TanStack Query | 缓存、去重、重试、失效、分页都交给 Query；不要复制进 Zustand |
| 7 | 当前订单 id / 详情抽屉 | URL + 派生 | 地址栏 | 路由 | 详情抽屉 / Query | URL `orderId`；抽屉开关 = `Boolean(orderId)` 派生 | 支持深链接/刷新；不另存 `open` 布尔，避免两个真相源 |
| 8 | 订单详情数据 | 服务端 | 服务端 | Query 缓存 | 详情抽屉 | `useQuery(['order', orderId])` | 与列表同源；mutation 后 invalidate 或更新缓存 |
| 9 | 备注草稿 | 表单 | 用户输入 | 抽屉打开期间 | 备注表单 | 本地 state / RHF | 保存才提交；切换订单或取消即丢弃；不能进全局 store |
| 10 | 表格选中行 ids | 局部 UI | 用户操作 | 列表页 | 表格 / 批量按钮 | 本地 state | 翻页/筛选变化清空；只有跨页选择才提升到 store 或 URL |
| 11 | 列显隐 | 共享客户端（UI 偏好） | 用户设置 | 跨页面 / 刷新 | 表格 | Zustand `uiPrefs` + persist | 偏好需要持久化；只 `partialize` 偏好字段，不混入服务端数据 |
| 12 | 批量操作 loading/error | 服务端 mutation | 服务端 / 请求 | mutation 生命周期 | 批量操作区 | `useMutation` | 不复制到 Zustand；成功 `invalidateQueries`，按需乐观更新 |
| 13 | WebSocket 连接状态 | 共享客户端 | 客户端连接 | 应用级 | 顶部指示器 / 实时逻辑 | Zustand `realtime` slice | 跨组件共享；socket 实例放模块层，store 只存状态 |
| 14 | 实时订单更新 | 服务端 | 服务端 | Query 缓存 | 列表 / 详情 | WebSocket 事件 → `queryClient.setQueryData` 或 invalidate | 不写 Zustand；保持 Query 为唯一缓存 |
| 15 | 退款向导阶段/错误/重试 | 复杂流程 | 向导本地 | 向导挂载期间 | 向导组件 | `useReducer`；复杂化再 XState | 互斥阶段 + guard + context；不能出现 `loading + success` 组合 |
| 16 | 当前用户/角色/权限 | 共享客户端（鉴权） | 服务端 / 登录 | 应用级 | 全局 | Zustand `auth` slice（或 AuthProvider） | 用户资料可存；token 用 httpOnly cookie，不进 localStorage；权限用派生函数 |
| 17 | 主题 / 侧边栏折叠 | 共享客户端（UI 偏好） | 用户设置 | 应用级 / 刷新 | 全局 | Zustand `uiPrefs` + persist | 低频偏好；持久化要有 `version` / `partialize` |
| 18 | 通知列表 / 未读数 | 服务端 | 服务端 | Query 缓存 | 顶部 / 通知页 | TanStack Query + WebSocket invalidate | 未读数是派生值；不另存一份 `unreadCount` |
| 19 | Toast 队列 | 局部 UI（应用级临时） | 客户端 | 短暂 | 全局提示 | 专用 `ToastProvider` + `useReducer` | 不持久化；自动过期；不要为它扩大全局 store |
| 20 | 按钮权限可见性 | 派生 | 当前用户/角色 | 随用户 | 各组件 | render / selector 派生 | 不存 `canExport` / `isAdmin` 布尔；权限规则集中在一个纯函数 |
| 21 | 全局请求指示 | 派生 | Query/mutation | 请求期间 | 顶部进度条 | `useIsFetching` / `useIsMutating` 派生 | 不手动维护 `isLoading`；避免双状态源 |

### 退款向导的判别联合

```ts
type RefundState =
  | { status: 'idle' }
  | { status: 'reviewing'; amount: number }
  | { status: 'submitting'; amount: number; attempt: number }
  | { status: 'success'; refundId: string }
  | { status: 'failed'; amount: number; error: string; attempt: number }

type RefundEvent =
  | { type: 'START' }
  | { type: 'SET_AMOUNT'; amount: number }
  | { type: 'SUBMIT' }
  | { type: 'SUCCESS'; refundId: string }
  | { type: 'FAIL'; error: string }
  | { type: 'RETRY' }
  | { type: 'CANCEL' }
```

- guard：`amount > 0 && amount <= order.total` 才允许 `SUBMIT`。
- context：`amount`、`error`、`attempt` 随状态携带，避免额外布尔值。
- 失败重试：`failed → submitting`，`attempt + 1`；成功/取消后回到 `idle` 或关闭向导。
- 只有出现层级/并行状态、需要可视化或复杂 invoke 时再升级 XState。

## 3. 推荐栈

| 层 | 选择 | 理由 | 不选什么 |
|---|---|---|---|
| 服务端状态 | TanStack Query | 缓存、去重、重试、失效、分页、乐观更新、SSR；服务端是权威 | 不把列表复制进 Zustand / Redux |
| 共享客户端状态 | Zustand | selector 切片、渲染粒度、persist、API 小；适合主题/侧栏/鉴权/实时连接 | 不用 Context 扛高频更新 |
| URL 状态 | Router search params | 可分享、刷新保留、前进后退；权威在地址栏 | 不把逐键输入写 URL |
| 局部 UI | `useState` / `useReducer` | 生命周期与组件一致，卸载即清理 | 不把弹窗/选中行/草稿全局化 |
| 表单 | react-hook-form + zod | 字段级订阅、schema 校验、复杂表单性能 | 不把表单草稿放进业务 store |
| 复杂流程 | `useReducer`；必要时 XState | 互斥阶段 + guard + 重试；判别联合消灭非法组合 | 简单开关不用 XState |
| 依赖注入 | Context | 低频、跨层、测试隔离；不追求高频订阅 | 不把 Context 当高频 store |
| 不引入 | Redux Toolkit / Jotai | 当前规模没有必要：无大团队约定/时间旅行刚需，无 atom 级细粒度刚需 | 需要时再按边界引入，不预装 |

**默认组合**：TanStack Query + Zustand + URL + 本地 state + RHF/zod；XState 只作为退款向导的升级选项。

## 4. 反模式清单

1. **服务端列表复制进 Zustand**：出现两份真相；缓存、失效、重试都要自己写，最终 store 里是旧副本。
2. **筛选全放本地 / 全放 store**：不能分享、刷新丢失；或者每敲一个字通知所有订阅者。正确做法是「输入草稿本地 + 已提交筛选 URL」。
3. **表单草稿、选中行全局化**：半成品对外可见，取消无法回滚；每次输入都通知无关组件。
4. **派生值存 state**：`unreadCount`、`isAdmin`、`filteredOrders` 与源数据不同步；权限/计数一律 render 派生。
5. **Context 当高频 store**：value 变全体消费者重渲染，没有 selector；高频共享用 Zustand。
6. **selector 返回新对象/新数组**：v5 双读一致性检查 → 无限循环；拆 selector 或用 `useShallow`。
7. **只加 selector 不加 `memo`**：父级重渲染仍会带走所有列表项；需要 `memo` + 稳定 id props。
8. **手动维护 loading/error**：与 Query 的 `isPending` / `isFetching` / `error` 双状态源，容易卡死。
9. **持久化服务端数据/actions**：存储膨胀、schema 过期；`partialize` 只存耐久偏好。
10. **简单流程上 XState**：开关/两三个状态用 `useState` 或 `useReducer` 足够，状态机是成本。

## 5. 迁移方案（Context + useReducer → Zustand）

1. **盘点与分类**：先把状态按七类分开；服务端数据单独标记，不随客户端状态一起迁。
2. **保留纯 reducer**：抽出领域逻辑与测试；store action 只构造 action 并 `set`，不复制规则。
3. **按 domain 建 store**：不要一个巨型全局 store；鉴权、UI 偏好、实时连接可拆 slice/store。
4. **替换消费者**：读值用 selector，写用 action；列表项 `memo` + 稳定 id + 按 id selector；父级重渲染不再带走全部 item。
5. **持久化**：`persist` + `partialize` + `version` / `migrate` / `merge`；旧裸数组先在 storage 适配层归一化；坏数据回退 seed。
6. **服务端数据迁 Query**：从 store 删除 data/loading/error；`queryKey` 纳入 URL 参数；mutation 后 invalidate 或乐观更新。
7. **筛选迁 URL**：输入草稿留本地；提交/防抖后写 search params；默认值与非法值回退；筛选变化重置页码。
8. **删除旧 Provider / Context**：保证单一真相源；迁移期如必须双写，明确读写边界并设截止日期。
9. **回归验证**：列表渲染范围、刷新/分享、坏数据、权限、退款流程；typecheck / lint / test / build。

**风险**：双写导致两个真相源；selector 新对象导致循环；父级重渲染未加 `memo`；迁移数据丢失；DevTools 能力弱化；团队需要统一规范。

## 6. 风险与取舍

| 维度 | 风险 / 取舍 | 对策 |
|---|---|---|
| 团队学习 | Query 的缓存心智、URL 序列化、Zustand selector 需要统一 | 一份规范 + code review 清单 + 示例 |
| 调试 | Zustand DevTools 弱于 Redux DevTools；Query 有专用 DevTools | devtools 中间件 + Query DevTools + 网络面板 |
| 迁移期 | Context/store 双写、数据格式不一致 | 按 domain 增量迁移，设截止日期，单一写入方 |
| 性能 | `find` selector O(n)、Context 高频、列表未 memo | 归一化 `Record<id, Task>`；selector 切片；`memo` + id |
| 包体积 | Query + Zustand 小于 RTK + RTK Query；XState/Jotai 按需 | 不预装未使用的库；按边界引入 |
| SSR | Query 需要 hydration；persist 可能 mismatch | `skipHydration` / `hasHydrated`；服务端预取 + hydrate |
| 安全 | token 进 localStorage 有 XSS 风险 | httpOnly cookie / 内存；store 只存用户资料 |

## 7. 团队落地规范

1. **服务端数据只进 Query**：组件不得把 `useQuery` 结果复制到 Zustand；mutation 后 invalidate 或更新缓存。
2. **可分享的页面状态进 URL**：已提交筛选、分页、排序、详情 id；输入草稿本地，提交/防抖后写 URL。
3. **本地优先，全局按需**：跨路由共享的客户端状态才进 Zustand；一个 domain 一个 store，禁止万能 store。
4. **派生值不存**：过滤结果、计数、权限、全局 loading 一律 render/selector 派生。
5. **selector 返回稳定引用**：标量或稳定对象；多字段用 `useShallow`；列表项 `memo` + 稳定 id。
6. **持久化只存耐久偏好**：`partialize` 白名单 + `version` / `migrate` / `merge`；不存 token、服务端列表、actions。
7. **复杂流程用判别联合**：互斥状态 + guard；只有层级/并行/可视化/invoke 复杂到需要时才上 XState。

## 8. 面试速答

1. **为什么 Zustand 比 Context 适合高频共享状态？**
   Context value 变化会调度所有消费者，没有字段级订阅；Zustand 在组件树外，通知虽是全量，但每个组件用 selector 取切片并用 `Object.is` 比较，细的是渲染层。再配合 persist/devtools，工程能力更完整。

2. **为什么服务端状态不放进客户端 store？Query 接管什么？**
   服务端是权威，数据有缓存生命周期。Query 负责缓存、去重、重试、失效、`staleTime`/`gcTime`、分页、乐观更新和 SSR；复制进 Zustand 会出现旧副本，还要重写整套缓存逻辑。

3. **Zustand 与 Redux Toolkit 怎么选？**
   Zustand 小而自由，selector 心智直接，样板少，适合中小团队和客户端状态；RTK 约定强、Immer、DevTools/时间旅行、RTK Query 完整，适合大团队/既有生态/强规范场景。选型看团队与调试需求，不看热度。

4. **Jotai / XState 的增量价值？什么时候不该用？**
   Jotai 用 atom 级订阅和依赖图换细粒度，适合分散状态和 Suspense 异步；XState 用状态图表达互斥阶段、guard、invoke 和可视化，适合退款/支付/上传等复杂流程。简单开关、小应用、团队不熟时不该引入。

5. **筛选状态为什么放 URL？输入草稿与已提交筛选怎么分离？**
   URL 天然可分享、刷新保留、支持前进后退；输入框逐键变化，放 URL 会污染历史。做法是输入本地 state，提交或防抖后写 search params，列表以 URL 为权威；前进/后退时同步草稿。

6. **Zustand selector 返回新对象为什么会无限循环？**
   v5 用 `useSyncExternalStore` 在渲染期和 commit 前各读一次 `getSnapshot`；每次 selector 都返回新对象，`Object.is` 永远不等，React 判定不一致并强制重渲染，形成循环。拆 selector 或 `useShallow`。

7. **Query 的 `staleTime` 与 `gcTime` 区别？**
   `staleTime` 是数据被视为新鲜、不会自动 refetch 的时长；`gcTime` 是没有观察者后缓存保留的时长。前者影响「何时重取」，后者影响「何时丢弃」。

8. **tearing 是什么？`useSyncExternalStore` 如何防？**
   并发渲染下，同一次提交的不同组件可能读到不同 store 版本，屏幕出现不一致。`useSyncExternalStore` 在渲染期与 commit 前双读快照，不一致就同步重渲染，保证一次提交看到一个版本；直接 `getState()` 绕过保护。

## 9. Vue / Pinia 对照

| Vue / 生态 | React / 生态 | 关键差异 |
|---|---|---|
| Pinia state / getters / actions | Zustand store / selector / actions | Pinia 响应式自动追踪；Zustand 靠 selector 显式订阅 |
| `storeToRefs` | selector / `useShallow` | 都避免整 store 订阅 |
| `pinia-plugin-persistedstate` | `persist` 中间件 | `version` / `migrate` / `merge` 是重点 |
| Vue Query | TanStack Query | 同一套缓存心智，API 近似 |
| Vue Router query | React Router / TanStack Router search | URL 作为筛选权威 |
| VueUse composable | 自定义 Hook | 组合方式不同，边界判断相同 |
| XState + `@xstate/vue` | XState + React | 状态机本身与框架无关 |

## 10. 结论

**默认栈**：TanStack Query 管服务端，Zustand 管跨路由客户端状态，URL 管可分享页面状态，本地 state 管瞬时 UI/草稿，RHF + zod 管复杂表单，`useReducer` 管流程，XState/Jotai/RTK 按边界按需引入。

**一句话**：状态管理的质量取决于「归属判断」，而不是库的数量；先问权威、范围、生命周期、是否派生，再问用哪个库。
