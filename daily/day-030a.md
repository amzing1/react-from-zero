# Day 030A · 阶段 1 补强（首测 74.9 → 目标 B 卷 ≥ 80）

> 阶段：1 · React 核心 | 日期：2026-12-03 | 预计时长：60 min + B 卷 45 min
> 状态：已完成（2026-12-04；B 卷已答 58.5/70，定向 8 题由 Claude 代答，用户确认直接过）
> 依据：`daily/day-030-quiz.md` 阅卷记录、`notes/stage-1-report.md` 弱项 Top 5

## 今日目标

学完本课时后，你应该能够：

1. 把 render 纯度、commit、StrictMode 讲成**因果链**，而不是背流程
2. 现场写出判别联合 + `never` 的穷尽检查，能解释它到底检查什么
3. 默写嵌套不可变更新；讲清 `ref.current` 为什么不是依赖；闭包三解法
4. 讲清 React 19 ref callback cleanup、`useImperativeHandle` 与 Vue 映射
5. 补 Tabs a11y、lazy 命名导出与 chunk 失败恢复
6. 用固定模板做代码挑错；讲清 Profiler 与 Compiler 的边界
7. B 卷闭卷 ≥ 80，通过后进入阶段 2

## 时间安排

| 时间 | 内容 |
|---|---|
| 0–10 | 检索热身 5 题（闭卷） |
| 10–50 | 六个补强模块（先答后讲） |
| 50–60 | 错点复述 + 休息 |
| 60–105 | B 卷闭卷重测（45 min） |
| 105–120 | 讲评 + 更新进度 |

## 0. 检索热身（闭卷，10 min）

先闭卷回答，再看讲评：

1. render 为什么必须纯？列出至少 3 件不能在 render 里做的事。StrictMode 开发环境下 render / commit / Effect 各执行几次？
2. `ref.current` 为什么不能放进 Effect 依赖？如果 Effect 需要读最新 ref 值但不想每次重跑，React 19 的解法是什么？
3. React 19 的 ref callback 返回 cleanup 后，卸载时发生什么？不返回 cleanup 时呢？StrictMode 下呢？
4. 用判别联合写 `SearchState`（idle / loading / success / error），并在 `switch` 的 `default` 做 `never` 穷尽检查。它检查的是什么？
5. `lazy` 加载命名导出怎么写？chunk 加载失败后，为什么 `reset()` 和给边界加 `key` 都无效？正确恢复方式是什么？

## 1. render 纯度、commit 与 StrictMode

### 自查

- render 里写 `document.title = ...` 为什么错？应该放哪里？
- React 可能丢弃一次 render 的结果吗？哪些场景？
- commit 四个子阶段分别做什么？哪个可中断？

### 要点

render 的职责是**根据 props / state 计算 UI 描述**（element 树），它必须满足三个性质：

- **可重复**：同样的输入得到同样的输出，执行两次不产生额外影响
- **可丢弃**：React 可以渲染到一半放弃（并发渲染中更高优先级插入）
- **可中断 / 可重启**：render 阶段分片执行，重启后重跑组件函数

因此 render 里不能做：

1. 修改 props / state / 外部变量（包括模块级变量）
2. 读写 DOM（`document.title`、`localStorage`、事件监听）
3. 发请求、订阅、启动 timer
4. 依赖不稳定输入（`Math.random()`、`Date.now()`；`useId` 是框架特例）

副作用属于事件处理或 Effect。render 里只做纯计算与派生。

**commit 四子阶段**（不可中断）：

```text
beforeMutation → mutation → layout → passive
```

- beforeMutation：`getSnapshotBeforeUpdate`
- mutation：DOM 增删改；layout effect 的 cleanup
- layout：`useLayoutEffect` setup、ref attach（DOM 已更新、未绘制）
- passive：`useEffect`（绘制后异步执行）

**StrictMode（开发）**：render 2 次、commit 1 次、Effect setup → cleanup → setup；生产 1 / 1 / 1。

双调用的目的：

1. 让不纯的 render 暴露出来（两次结果不一致、副作用翻倍）
2. 检查 Effect 的 cleanup 是否完整（模拟卸载再挂载）
3. 为未来可复用状态（Activity / Offscreen）做准备

### 面试追问

- React 为什么敢双调用 render？如果 render 里有副作用，会发生什么？
- `useLayoutEffect` 与 `useEffect` 的时机差异？为什么测量布局要用前者？

## 2. 判别联合 + `never`

### 自查

- 可选字段模型 `{ loading: boolean; data?: User[]; error?: Error }` 允许哪些非法组合？
- `never` 到底检查什么？它和「消灭不可能状态」是什么关系？

### 要点

判别联合让状态**互斥**，数据**随状态携带**：

```ts
type SearchState =
  | { status: 'idle' }
  | { status: 'loading'; query: string }
  | { status: 'success'; query: string; users: User[] }
  | { status: 'error'; query: string; message: string }

function describe(state: SearchState): string {
  switch (state.status) {
    case 'idle':
      return '输入关键词开始搜索'
    case 'loading':
      return `正在搜索「${state.query}」`
    case 'success':
      return `${state.users.length} 条结果`
    case 'error':
      return state.message
    default: {
      const exhaustive: never = state
      throw new Error(`Unhandled status: ${String(exhaustive)}`)
    }
  }
}
```

三个层次要分开说：

1. **联合类型**负责「不可能的组合根本表达不出来」——`loading` 不能同时带 `users`
2. **判别字段**让 TS 在 `switch` 里收窄，访问 `state.users` 前必须先判断 `status`
3. **`never` 赋值**是编译期穷尽检查：以后新增 `empty` 成员，`default` 里的 `state` 不再是 `never`，编译立即报错

所以「消灭不可能状态」的是联合类型；`never` 是防止未来改类型时漏处理的保险。reducer 的 `default` 同理：

```ts
default: {
  const exhaustive: never = action
  throw new Error(`Unhandled action: ${String(exhaustive)}`)
}
```

### 面试追问

- 为什么说可选字段模型是「状态爆炸」？举一个 UI 出错的例子。
- `never` 和 `unknown` 的区别？`never` 能赋值给谁？

## 3. 不可变更新、`ref.current` 与闭包

### 自查

- `user.address.city` 的不可变更新怎么写？
- `ref.current` 不是依赖的**根本原因**是什么？（不是「引用稳定」）
- 闭包陷阱的三种解法，各自适用什么场景？

### 要点

**嵌套不可变更新**：只复制发生变化的那条路径，每一层都要展开：

```ts
setUser({
  ...user,
  address: {
    ...user.address,
    city: 'Shanghai',
  },
})
```

用函数式更新避免依赖旧 state：

```ts
setUser((prev) => ({
  ...prev,
  address: { ...prev.address, city: 'Shanghai' },
}))
```

常见错误：展开错对象（`...c` 而不是 `...prev.address`）、漏层级、只改叶子但父级还是旧引用。

**`ref.current` 为什么不是依赖**：

- React 不追踪 `ref.current` 的读写；修改它**不会触发 render**
- 依赖数组在 render 时求值；`ref` 对象本身地址永远不变，React 也无法知道 `current` 何时变
- 即使把 `ref.current` 写进依赖，Effect 也不会因为 `current` 变化而重跑；它只会在其他依赖变化时顺带读到「执行那一刻」的值

正确选择：

| 需求 | 方案 |
|---|---|
| 值变化要触发 Effect | 用 state，放进依赖 |
| 需要最新值但不想重跑 Effect | `useEffectEvent`（React 19.2+）或 latest ref 模式 |
| 保存 DOM / timer / 可变实例 | `useRef` |

**闭包三解法**：

1. **放进依赖**：Effect / 回调使用的响应式值都写进依赖（值驱动，首选）
2. **函数式更新**：`setCount((c) => c + 1)`，避免依赖旧 state
3. **`useEffectEvent` / latest ref**：把「非响应式逻辑」抽出来，始终读最新值，又不进依赖

`useEffectEvent` 的边界：只能在 Effect 内调用；不能传给子组件；不能写进依赖数组。它的定位是「Effect 里的事件处理函数」，不是普通回调。

### 面试追问

- 为什么 React 有 stale closure，Vue 没有？（快照 vs 响应式读取）
- `useEffectEvent` 和 `useCallback` 的区别？为什么后者解决不了闭包陷阱？

## 4. React 19 ref callback cleanup 与 Vue 映射

### 自查

- ref callback 返回 cleanup 与返回 `undefined`，卸载行为差在哪？
- StrictMode 下 ref callback 执行几次？
- Vue 的 `ref()`、模板 ref、`defineExpose` 分别对应 React 什么？

### 要点

**React 19 ref callback cleanup**：

```tsx
<div
  ref={(node) => {
    // setup：node 挂载时
    return () => {
      // cleanup：node 卸载或 ref 变化时
    }
  }}
/>
```

- 返回 cleanup：卸载 / ref 变化时调用 cleanup，**不再**用 `callback(null)` 通知
- 不返回 cleanup：保留旧行为，卸载时调用 `callback(null)`
- 开发环境 StrictMode：setup → cleanup → setup，用来验证 cleanup 完整
- ref callback 每次 render 都是新函数 → 旧 ref detach、新 ref attach；需要稳定时用 `useCallback`

**`useImperativeHandle`**：

```tsx
function FancyInput({ ref }: { ref?: Ref<FancyInputHandle> }) {
  const inputRef = useRef<HTMLInputElement>(null)

  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current?.focus()
    },
  }), [])

  return <input ref={inputRef} />
}
```

- 自定义暴露给父组件的实例形状，依赖数组语义类似 `useMemo`
- React 19 中 `ref` 是普通 prop，不再需要 `forwardRef`

**Vue 映射**：

| Vue | React |
|---|---|
| `ref()` / `reactive()` 响应式状态 | `useState` / `useReducer` |
| 模板 ref（`ref="el"`） | DOM ref（`useRef` + `ref={}`） |
| `defineExpose` | `useImperativeHandle`（或 React 19 ref-as-prop） |
| 非响应式可变值（闭包变量） | `useRef` |

注意：`useRef` **不等于** Vue 的 `ref()`；它不会触发渲染，对应的是「不想触发渲染的可变盒子」。

## 5. Tabs a11y 与 lazy

> 2026-12-03 用户要求：a11y 了解即可，不进入复习队列与 B 卷；本节 Tabs 键盘练习跳过，只保留概念认知。

### Tabs（WAI-ARIA APG）

结构：

```tsx
<div role="tablist" aria-label="设置">
  <button role="tab" id="tab-a" aria-selected="true" aria-controls="panel-a" tabIndex={0}>A</button>
  <button role="tab" id="tab-b" aria-selected="false" aria-controls="panel-b" tabIndex={-1}>B</button>
</div>
<div role="tabpanel" id="panel-a" aria-labelledby="tab-a" tabIndex={0}>...</div>
```

要点：

- `role="tablist" / "tab" / "tabpanel"` 三件套
- `aria-selected`、`aria-controls`、`aria-labelledby`、稳定的 `id`
- **roving tabindex**：选中的 tab `tabIndex=0`，其余 `-1`；Tab 键只进出一组，不逐个停留
- 键盘：水平 `←/→`，垂直 `↑/↓`，`Home/End` 跳首尾
- 激活模式：自动激活（焦点移动即切换）或手动激活（`Enter/Space` 才切换），二选一并保持一致
- 焦点管理：方向键移动后 `focus()` 到新 tab
- 面板：非激活面板 `hidden` 或卸载；面板内无焦点元素时 `tabIndex=0`
- 不要给包含可聚焦内容的容器加 `aria-hidden`

### lazy 命名导出

```ts
const NamedPage = lazy(() =>
  import('./NamedPage').then((m) => ({ default: m.NamedPage })),
)
```

- `.then` 必须返回 `{ default: ... }`，否则 `lazy` 拿不到组件
- 必须配合 `Suspense`（pending）和 Error Boundary（rejected）
- 常见嵌套：Error Boundary 在外、Suspense 在内，失败和加载都能兜住

**chunk 加载失败**：

- 动态 `import()` reject 后，`lazy` 缓存的是这个 rejected promise
- `reset()` 只重置边界自身状态；给边界加 `key` / `resetKeys` 只重挂载边界子树，都不会重新发起 `import()`
- 真正恢复：刷新页面；Vite 可监听 `vite:preloadError` 自动 reload；或重新创建 lazy 组件并重新 import（受模块缓存/缓存破坏影响）
- 生产建议：捕获 chunk 失败，提示用户刷新，并上报监控

## 6. 代码挑错模板与 Profiler / Compiler

### 挑错模板（按顺序扫）

1. **依赖**：内联对象 / 函数、漏依赖、多余依赖
2. **cleanup**：abort、timer、订阅、事件监听
3. **异步**：`response.ok`、`catch`、错误态、竞态守卫
4. **状态模型**：布尔组合 → 判别联合；派生值是否进 state
5. **性能**：防抖、派生 vs `useMemo`、key
6. **类型**：`useState([])` 推成 `never[]`、`any`
7. **a11y**：label、role、焦点

原题至少 6 个问题：

1. `config` 每次 render 新对象 → Effect 每次 render 都发请求（请求风暴）
2. 没有 `AbortController` / cleanup → 竞态，旧响应覆盖新结果
3. 没有 `.catch` / `response.ok` → 网络与 4xx/5xx 不处理，loading 永远不结束
4. `filtered` 的 `useMemo` 依赖是 `[]` → 永远用第一次的 `results`/`query`，结果不更新
5. 没有防抖 → 每个字符都请求
6. `loading` / `results` 分开存 → 可能出现 loading 为 false 但 results 是旧的；应改判别联合/请求键派生
7. `useState([])` 推成 `never[]`；`data` 未做类型校验

### Profiler

- `actualDuration`：本次提交实际渲染耗时（含子树）
- `baseDuration`：假设没有任何 memo 时，整棵子树完整渲染的估算耗时
- 两者对比看 memo / 结构优化是否值得
- 流程：DevTools Profiler 记录 → 执行交互 → Flame / Ranked 找热点 → 「Why did this render?」看 props / state / context → 只改一处 → 重新记录对比

### Compiler 边界

- Compiler 自动 memo：JSX 元素、对象 / 数组字面量、函数表达式、可证明安全的计算
- 仍需手写 `memo` / `useMemo` / `useCallback` 的场景：
  1. Compiler 跳过的代码（违反 Rules of React、动态写法、未编译的第三方 / 增量迁移边界）
  2. 与外部命令式库的稳定引用契约（订阅、imperative API）
  3. 调试 / 显式 opt-out
- Compiler 不改变状态模型与数据流，只减少重复计算；不要把「性能问题」都寄希望于它

## 7. B 卷重测

> 作答卷：[day-030-quiz-b.md](day-030-quiz-b.md)

- 100 分，45 min，闭卷，目标 **≥ 80**
- 重点覆盖：A2 / A3 / A4、B1 / B3、C1 / C3，穿插已掌握点抽查
- 不考 a11y（按用户要求），不考测试细节（按用户要求）
- 通过后：勾选 030，阶段 1 完成 24 / 24，进入阶段 2（031 并发渲染心智模型）

### B 卷执行记录（2026-12-04）

全量版 B 卷重复题过多，用户反馈后改为定向补测。已答 A / B 部分：

| A1 | A2 | A3 | A4 | B1 | B2 | B3 | 小计 |
|---|---|---|---|---|---|---|---|
| 7.0 | 9.5 | 10 | 10 | 8.0 | 6.0 | 8.0 | **58.5 / 70** |

剩余单点补测（每题只问一个点，已答对的跳过）：

1. commit 阶段（含 passive）能否被中断？`useEffect` 回调在什么时刻执行？
2. StrictMode 双调用的三个目的？
3. Effect cleanup 在哪些时刻执行？依赖变化时先 cleanup 还是先 setup？
4. 条件调用 Hook 时，第 n 个 hook 读到谁的 state？为什么不是「第 n+1 个 fiber」？
5. `useDeferredValue` 与 debounce 的区别？为什么不能替代取消请求？
6. `TodoPanel` 中 fetch 失败 / 4xx / Abort 分别缺什么处理？失败时 loading 与 UI 会怎样？
7. `useImperativeHandle` 的 deps 省略、写 `[]`、写 `[count]` 分别什么行为？
8. 多态组件内部断言如何隔离，避免泄漏给调用方？

## 8. 定向补测 8 题（Claude 代答，2026-12-04）

> 用户要求直接过、由 Claude 代答。以下答案供复习队列抽查使用；面试前建议能不看稿复述。

1. **commit 可中断性 / passive 时机**：commit 全程不可中断，`beforeMutation → mutation → layout` 同步执行；`useEffect` 不属于 commit 同步阶段，它在 commit 完成后由 Scheduler 调度，通常浏览器绘制后异步执行；`useLayoutEffect` 在 layout 阶段、绘制前同步执行。
2. **StrictMode 双调用的三个目的**：① 暴露不纯 render；② 检查 Effect cleanup 是否完整（setup→cleanup→setup，模拟卸载再挂载）；③ 为可复用状态做准备（组件可能被隐藏/显示，Effect 必须能重复 setup/cleanup），React 19 也检查 ref callback cleanup。
3. **cleanup 执行时机**：依赖变化、Effect 即将重跑前，先 cleanup 旧 Effect 再 setup 新 Effect；组件卸载时 cleanup；StrictMode 开发挂载时 setup→cleanup→setup。cleanup 不在 render 阶段执行。
4. **条件调用 Hook 的错位**：同一 fiber 的 `memoizedState` 是按调用顺序存放的 hook 节点链表；更新时第 n 次 hook 调用取第 n 个节点。条件调用改变数量/顺序，导致第 n 个 hook 读到别的 hook 的节点——是**同一个 fiber 内错位**，不是「第 n+1 个 fiber」；数量不匹配报 `Rendered fewer/more hooks than expected`。
5. **`useDeferredValue` vs debounce**：deferred 是并发渲染调度，无固定延迟、可跳过中间值、只影响渲染优先级；debounce 是定时器，停止输入 delay 后才执行。deferred 不发起/取消请求、不减少请求数，也不能阻止旧响应写 state，所以不能替代 `AbortController`。
6. **`TodoPanel` 错误处理**：缺 `response.ok`（4xx/5xx 仍 resolved）、缺 `.catch`（网络/JSON 错误变 unhandled rejection）、缺 `AbortError` 区分。失败时 `loading` 永远停在 `true`，UI 卡在加载、旧数据不清、无法重试；还缺 AbortController + cleanup 导致的竞态。修复：`response.ok` 判断 + `.catch` 写 error 态 + `finally` 复位 loading + AbortError 忽略 + cleanup abort。
7. **`useImperativeHandle` deps**：省略 → 每次 render 重建 handle，不会 stale，但 identity 每次变；`[]` → 只建一次，`createHandle` 读 state 会 stale，父组件拿到过期值；`[count]` → count 变化时重建。规则：`createHandle` 里读到的响应式值都要写进 deps。
8. **多态组件内部断言隔离**：公共签名用泛型 `C extends ElementType` + `Omit<ComponentPropsWithoutRef<C>, 'as' | keyof OwnProps>` 组合 props，ref 用 `{ ref?: ComponentPropsWithRef<C>['ref'] }`；内部把 `as` 断言成 `ElementType`，只留一处并注释原因，断言不进入导出类型；用 type tests 锁公共 API，禁止 `any` 泄漏。

## 完成标准

- [x] 热身 5 题 4.0 / 5（render 纯度、ref、ref cleanup、lazy 基本正确；never 的 `any` 错误已纠正）
- [x] 六个补强模块完成；未掌握点已写入复习队列
- [x] B 卷已答部分 58.5 / 70（83.6%）；C 部分按失分点定向补测，8 题由 Claude 代答（用户确认直接过）
- [x] 错点写入 `notes/mistakes.md`，`progress.md` 已更新

## 参考资料

- [react.dev · Keeping Components Pure](https://react.dev/learn/keeping-components-pure)
- [react.dev · StrictMode](https://react.dev/reference/react/StrictMode)
- [react.dev · useEffectEvent](https://react.dev/reference/react/useEffectEvent)
- [react.dev · useImperativeHandle](https://react.dev/reference/react/useImperativeHandle)
- [react.dev · lazy](https://react.dev/reference/react/lazy)
- [WAI-ARIA APG · Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
- [React Compiler · Introduction](https://react.dev/learn/react-compiler)
- `notes/vue-to-react-mapping.md`
- `notes/mistakes.md`
