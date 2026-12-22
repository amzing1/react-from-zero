# Vue → React 对照手册

> 用法：每学一个主题就回来补充。**相似 ≠ 等价**，重点看“差异”一列。
>
> 版本：Vue 3（Composition API） / React 19.3

## 一、最根本的差异：更新模型

| 维度 | Vue 3 | React 19 |
|---|---|---|
| 依赖追踪 | Proxy 响应式，精确到属性 | 无自动追踪；setState 标记组件，重新执行组件函数 |
| 更新单位 | 响应式依赖 → 对应副作用/组件 | 状态所在组件及其子树重新 render，再 diff |
| 数据修改 | 可变修改，自动触发 | 不可变更新，替换引用 |
| 视图描述 | template，编译期优化 | JSX，运行时创建 element |
| 调度 | 微任务批量更新 | 并发调度 + Lane 优先级，可中断 |
| 性能直觉 | 少改数据 = 少更新 | 状态位置、组件边界、memo 决定重渲染范围 |

**一句话**：Vue 在“数据”层面做细粒度追踪；React 在“组件”层面做粗粒度重渲染，再用 diff 和调度优化。

**最重要的反直觉点**

1. `useState` 返回的是**某次渲染的快照**，不是永远最新的变量。
2. `useRef` 不是 Vue 的 `ref`：修改 `.current` **不会触发重新渲染**。
3. React 的 `setState` 不是“赋值”，而是**请求下一次渲染**；同一事件内的多次更新会批处理成一次 render。批处理决定“渲染几次”，快照决定“读到哪个值”。
4. Vue 的“可变更新”只对 `push` / `splice` 等**变异方法**自动生效；`filter` / `map` 返回新数组，仍需重新赋值。React 没有自动机制，**任何更新都要手动产生新引用**。

## 二、语法与 API 对照

| 能力 | Vue 3 | React 19 | 注意 |
|---|---|---|---|
| 组件定义 | SFC `<script setup>` | 函数组件 | React 组件就是函数 |
| 模板 | template | JSX | JSX 是表达式，不是字符串 |
| 条件渲染 | `v-if` / `v-else` | `cond && <A/>` / 三元 | 注意 `0 &&` 的坑 |
| 列表 | `v-for` | `array.map()` + key | key 必须稳定 |
| 双向绑定 | `v-model` | `value` + `onChange` | 单向数据流 |
| 事件 | `@click` | `onClick` | camelCase，传函数 |
| 事件修饰符 | `.stop` / `.prevent` | `e.stopPropagation()` / `e.preventDefault()` | 手动调用 |
| 子传父 | `emit` | callback prop | `onXxx` 命名约定 |
| 默认插槽 | `<slot />` | `children` | 组合思维 |
| 具名插槽 | `<slot name="x">` | 多个 props / 对象 children | 没有 slot 语法 |
| 作用域插槽 | `v-slot="props"` | render props / 函数 children | 函数作为子节点 |
| 依赖注入 | `provide/inject` | `createContext/useContext` | Context 变化影响消费者 |
| 全局状态 | Pinia / Vuex | Zustand / Redux Toolkit / Jotai | 生态不同，理念可迁移 |
| 路由 | Vue Router | React Router / TanStack Router | 都有数据路由能力 |
| 元框架 | Nuxt | Next.js / React Router framework | Next 16 为当前主线 |
| 异步组件 | `defineAsyncComponent` | `lazy` + `Suspense` | 需要加载态 |
| 传送门 | `<Teleport>` | `createPortal` | 用于 Modal/Tooltip |
| 缓存组件 | `<KeepAlive>` | `<Activity>`（19.2+） | 隐藏时 effect 会卸载 |
| 过渡动画 | `<Transition>` | `<ViewTransition>` / Motion / CSS | 19.3 稳定 ViewTransition |
| 自定义指令 | `v-xxx` | 自定义 Hook / ref / 组件 | 用组合表达行为 |
| 逻辑复用 | mixins（旧）/ composables | 自定义 Hook | Hook 只能在顶层调用 |
| 全局插件 | `app.use()` | Provider / 模块初始化 | 没有 app 实例概念 |
| 模板 ref | `ref="el"` | `useRef` + `ref={el}` | DOM 引用 |
| 暴露方法 | `defineExpose` | `useImperativeHandle` / ref-as-prop | React 19 可直接 ref |
| 响应式数据 | `ref` / `reactive` | `useState` / `useReducer` | 不可变更新 |
| 派生状态 | `computed` | 渲染期直接计算，必要时 `useMemo` | 不要默认 memo |
| 监听 | `watch` / `watchEffect` | `useEffect` / 事件回调 / `useEffectEvent` | Effect 不是 watch |
| 挂载 | `onMounted` | `useEffect(..., [])` / `useLayoutEffect` | 注意 StrictMode |
| 更新 | `onUpdated` | 无直接对应 | 通常不需要 |
| 卸载 | `onUnmounted` | Effect cleanup | 清理副作用 |
| DOM 更新后 | `nextTick` | `useLayoutEffect` / `useEffect` | 没有完全等价物 |
| 纯展示切换 | `v-show` | `hidden` / CSS / `<Activity>` | 是否保留状态 |
| 原始 HTML | `v-html` | `dangerouslySetInnerHTML` | 有 XSS 风险 |
| 错误捕获 | `onErrorCaptured` | Error Boundary | 类组件/库实现 |
| 异步边界 | `<Suspense>`（实验） | `<Suspense>` | React 中更核心 |
| 样式作用域 | `<style scoped>` | CSS Modules / Tailwind / CSS-in-JS | 生态选择更多 |

### Day 003 补充：组件接口的三个关键差异

1. **Context 的更新粒度**：`value={{ theme, toggleTheme }}` 每次 Provider 渲染都会创建新对象，`Object.is` 必然失败，**所有消费者重渲染**，不管它读了哪个字段。Vue 的 `provide/inject` 通常传递响应式值，由响应式系统按属性追踪。优化：拆分 Context、稳定 value（`useMemo`）、下移 Provider。
2. **挂载/卸载**：`{open && <Comp />}` ≈ `v-if`（真正卸载、cleanup、state 重置）；组件内提前 `return null` ≈ `v-show`（保留 state 和 Effect），但**必须写在所有 Hooks 之后**，否则违反 Hooks 调用顺序。React 的 Hooks 不能条件调用，Vue 的 composable 可以。
3. **render prop 与事件回调**：`renderActions={(user) => <Node />}` 是渲染期调用的函数，必须纯；`onEdit` 这类事件回调只能在事件/Effect 中调用，写成 `onClick={onEdit(user)}` 会在渲染期误触发。

> React 19 补充：`<Context value={...}>` 可以直接作为 Provider；`use(Context)` 允许条件调用，`useContext` 不允许。

### Day 018 补充：Pinia 与 reducer/Context 的细分映射

| Pinia | React（项目 B 的做法） | 关键差异 |
|---|---|---|
| `state` | `useReducer` 的 state + Provider | Pinia 可直接改；React 必须返回新对象/新数组 |
| `getters`（缓存 + 依赖追踪） | render 派生 / selector 纯函数 | React 默认每次 render 重算；需要缓存才上 `useMemo` |
| `actions`（可异步） | 事件处理 + `dispatch` | 异步在事件/action 内；reducer 始终同步纯函数 |
| 多模块 store | 多 Context（state / dispatch 拆分） | Context 按 value 引用通知，无字段级订阅 |
| `storeToRefs` | 无完全等价物 | 消费者读整个 Context value；要细粒度用 selector 型 store（Zustand） |
| 模块级单例 | Provider 树内作用域 | Context 可嵌套不同 Provider，天然多实例 |

一句判断：**需要跨组件共享、多个事件修改**的状态用 reducer + Context（或状态库）；只服务某个面板 UI 的筛选条件留在本地。

### Day 020 补充：watch / watchEffect 与 useEffect

| Vue | React | 关键差异 |
|---|---|---|
| `watch(source, cb)` | `useEffect(setup, deps)` | Vue 显式声明 source；React 手动列 deps，按 `Object.is` 比较 |
| `watchEffect(cb)` | 无直接等价 | Vue 自动收集依赖；React 必须手动列依赖 |
| `watch(..., { immediate: true })` | 默认挂载后执行 | React Effect 没有"非立即"模式 |
| watch 回调的 `onCleanup` | Effect cleanup | 下一次执行前调用 |
| `flush: 'post'` | `useEffect`（绘制后） | 大体对应；`flush: 'pre'` 无直接等价 |
| `onMounted` / `onUnmounted` | `useEffect(..., [])` + cleanup | React 用同一套机制 |
| 自动依赖追踪 | 手动依赖数组 | 引用变化也会触发 React Effect；Vue 按属性依赖触发 |

### Day 021 补充：computed / watch 与「不需要 Effect」

| Vue | React | 关键差异 |
|---|---|---|
| `computed` | render 派生 / `useMemo` | Vue 自动追踪并缓存；React 默认每次 render 重算，贵才 memo |
| `watch(..., { immediate: true })` 同步派生 | 通常不需要 Effect | 派生直接 render 算；Effect 只同步外部系统 |
| `watch` 里发请求 | `useEffect` + cleanup（或 Query / 框架 loader） | 随参数变化的请求是 Effect 的合法特例 |
| watch 回调读最新响应式值 | `useEffectEvent` / ref 最新值 | Vue 持有稳定 ref/proxy，执行时读 `.value`；React 闭包捕获某次 render 的变量 |
| `onMounted` 初始化应用 | 模块级初始化 | React 的 mount Effect 在 StrictMode 下双调用 |

Vue 不是天生免疫 stale closure：如果在 setup 时把响应式对象解构成原始值保存，同样会失去响应性。关键在于「稳定引用 + 调用时读取」。React 的 render 作用域变量每次都是新的，Effect 闭包捕获的是快照；`useEffectEvent` 用共享 `ref.impl` 让旧函数读到最新回调。

> 判断口诀：**能算的 render 算，用户做的进事件，换实例用 key，只有同步外部系统才用 Effect。**

### Day 022 补充：自定义 Hook 与 Vue composable

| Vue composable / VueUse | React 自定义 Hook | 关键差异 |
|---|---|---|
| `useCounter` 返回 ref | `useCounter` 返回当前 render 的值 | Vue 持有稳定响应式对象；React 每次 render 生成快照 |
| 解构需 `toRefs` 保响应性 | 直接解构值 / 函数 | React 无自动解包；解构的是当次快照 |
| `watchEffect` 自动依赖追踪 | 手动 deps | Vue 自动收集；React 靠引用比较 |
| `refDebounced` / `useDebounceFn` | `useDebouncedValue` / `useDebouncedCallback` | 防抖值 vs 防抖函数；React 回调要 ref 取最新 |
| `useLocalStorage` | 自写 / usehooks-ts | VueUse 内置 serializer / 跨标签；React 常自写 |
| `useFetch` | 自写 / TanStack Query | React 生产更偏 Query；Vue 生态常用 VueUse |
| composable 可组合 | Hook 可调 Hook | 都要求顶层调用；React 靠调用顺序存状态 |

一句：Vue 组合**响应式对象**，React 组合 **render 快照 + 调用顺序**。自定义 Hook 每次调用状态独立，需要共享时提升到 Context / 状态库。

### Day 023 补充：错误、Suspense 与异步组件

| Vue | React | 关键差异 |
|---|---|---|
| `onErrorCaptured` / `errorCaptured` | Error Boundary 类组件 | Vue 是 Hook / 选项，返回 `false` 阻止冒泡；React 只能类，最近边界渲染 fallback |
| `app.config.errorHandler` | `onUncaughtError` / `onCaughtError` | 全局兜底；React 区分 caught / uncaught / recoverable |
| `<Suspense>`（实验） | `<Suspense>`（稳定） | React 集成 lazy / use / 流式 SSR / transition |
| `defineAsyncComponent` | `lazy` | Vue 可配 loading / error / delay；React 交给 Suspense + Error Boundary |
| `async setup` | `use(promise)`（Day 039） | Vue 组件级异步；React 渲染中读缓存的 Promise |

一句：React 用**组件边界**兜错误、**Suspense** 管等待、**lazy** 做代码分割；组合时 Error Boundary 在外，Suspense 在内。

### Day 024 补充：持久化、聚焦与 chunk 重试

| Vue | React | 关键差异 |
|---|---|---|
| `watch(state, () => localStorage.setItem(...), { deep: true })` | Effect 依赖 `[state]` 写回 | Vue 自动追踪；React 手写依赖 |
| VueUse `useLocalStorage` | `usePersistentReducer` / `useLocalStorage` | Vue 返回响应式 ref 自动同步；React 惰性 init 读 + Effect 写，注意 StrictMode 双执行 |
| 模板 ref + `onMounted` / `nextTick` | `useRef` + Effect | Vue mounted 时 DOM 已就绪；React ref 在 commit 后赋值，render 期间为 `null` |
| `autoFocus` 属性 | 同左 / ref + Effect | 动态挂载、需要额外行为时用 Effect |
| `defineAsyncComponent` 的 errorComponent | Error Boundary + `lazy` | Vue 可配 error/loading/delay；React 组合边界与 Suspense，chunk 失败需刷新或 `lazyWithRetry` |

一句：Vue 的持久化与聚焦靠响应式系统和生命周期钩子自动完成；React 要显式选择「初始化 / Effect / commit 后」的位置，并自己处理缓存失败的重试。

### Day 025 补充：组件模式与 Vue 的映射

| Vue | React | 关键差异 |
|---|---|---|
| 具名插槽 + `provide/inject` | compound components + Context | Vue 插槽是模板结构；React 子组件从 Context 读隐式状态，结构任意、可打乱 |
| 作用域插槽 | render props / children as function | 都把内部状态回传给调用方渲染 |
| Mixin | HOC | 都做横切复用、都有命名冲突；被 Composition API / Hooks 取代逻辑注入部分 |
| composable | 自定义 Hook | composable 可条件调用、组合响应式对象；Hook 必须顶层调用、状态按 fiber 链表顺序存放 |
| `v-model` | `value` + `onValueChange`（组件库再加 `defaultValue`） | Vue 双向绑定；React 受控单向，内部不自更新 |
| 无样式组件库（Reka UI） | headless（Radix UI / Headless UI） | 状态 + 交互 + a11y 与样式分离 |
| `<slot :item="x" />` 回调函数 | `children: (state) => ReactNode` | 类型上用函数签名表达，TS 推断强于 Vue 插槽 |

一句：**compound ≈ 具名插槽 + provide/inject，render props ≈ 作用域插槽，HOC ≈ Mixin，headless ≈ Reka UI / VueUse。** 但 React 的 Context 消费者会因 value 引用变化整体重渲染，Vue 的 provide/inject 配合响应式系统可细粒度更新。

### Day 026 补充：组件 API 与类型系统

| Vue | React | 关键差异 |
|---|---|---|
| `<script setup generic="T">` | `function List<T>()`（`.tsx` 箭头写 `<T,>`） | 都从 props 推断；React 靠 TS 泛型，Vue 靠 SFC 编译宏 |
| `defineProps<Props>()` | `interface Props` + 参数解构 | Vue 编译宏；React 普通类型，无运行时声明 |
| `defineSlots` | `children` / render props 的函数类型 | Vue 显式声明插槽类型；React 用 `ReactNode` / 函数签名表达 |
| `<component :is="tag">` | `as` 多态 prop | Vue 运行时动态组件；React 用泛型在**编译期**收窄 props 与 ref |
| `defineEmits` | `onXxx` 回调 props | Vue 宏声明事件；React 就是函数 prop |
| `defineExpose` | `useImperativeHandle` / ref-as-prop | React 19 ref 是普通 prop，新代码不必 `forwardRef` |
| `PropType` / 运行时 validator | TS 类型 + 运行时校验 | 类型只保护编译期，接口 / localStorage 数据仍要类型守卫 |

一句：Vue 的泛型组件与插槽类型靠 SFC 编译宏；React 用普通 TS 泛型、`ComponentProps` 与判别联合把组件契约写进调用签名，并用 `@ts-expect-error` 做类型回归测试。

### Day 027 补充：性能与更新粒度

| Vue | React | 关键差异 |
|---|---|---|
| `computed` | `useMemo` | Vue 自动追踪依赖、按需失效；React 手写 deps、只做引用缓存 |
| 模板自动依赖追踪 | 无 | Vue 更新到属性级；React 组件级重渲染 + reconcile |
| `v-memo` | `memo` / `useMemo` | Vue 模板子树跳过；React 组件级 / 值级 |
| `watch` 自动收集依赖 | `useEffect` 手写 deps | 手动依赖导致 stale closure / 漏依赖 |
| `shallowRef` / `markRaw` | 无直接对应 | 控制响应式深度 vs 控制引用比较 |
| 响应式运行时 | React Compiler | Vue 运行时追踪；Compiler 是编译期静态分析，不改变运行时模型 |
| Vue DevTools Performance | React DevTools Profiler / `<Profiler>` | 都按组件测量；React 看 `actualDuration` / `baseDuration` |

一句：Vue 的细粒度来自运行时依赖追踪；React 默认父级渲染带动子树，所以用状态下移、children 提升、组件拆分收窄渲染范围，最后才是 memo。缓存是否值得由 Profiler 的「计算成本 × 重渲染频率」决定；Compiler 把常见 memo 化自动化，但不替代测量。

### Day 044 补充：Zustand 与 Pinia

| Vue / Pinia | Zustand | 关键差异 |
|---|---|---|
| `defineStore` + `state` | `create((set, get) => ({ ... }))` | Pinia 响应式自动追踪；Zustand 靠 selector 声明订阅切片 |
| getters（自动缓存） | selector / render 派生 | getters 缓存值；React 侧派生在 render 算，贵才 `useMemo` |
| actions（直接改 state） | store 方法 + `set` | Pinia 可直接赋值；Zustand 必须不可变替换 |
| `storeToRefs` | selector / `useShallow` | 都避免整 store 订阅；v5 只做 `Object.is`，返回新对象要 `useShallow` |
| `store.$subscribe` | `subscribe`（`useSyncExternalStore`） | 通知都是全量；渲染粒度由切片比较决定 |
| 插件 | 中间件（persist / devtools / immer） | 机制不同，目的相同 |
| 手写 persist（watch + localStorage） | `persist` 中间件 | version/migrate、partialize、hydration 时序（异步 / SSR） |

一句：Pinia 的「细」来自响应式依赖追踪；Zustand 的「细」来自 selector 切片 + `Object.is` 比较——通知仍是全量，**细的是渲染**。

### Day 047 补充：selector 粒度与 persist 迁移

- **selector 不是万能的**：selector 只挡 store 通知；父组件重渲染仍会带动子组件。列表项需要 `memo` + 稳定 props（只传 id）+ 按 id selector，三者配合才有「只更新一项」。
- **不可变更新是渲染粒度的前提**：更新时只替换命中的 task 对象，其余对象保持引用，`find` 返回同引用才能 `Object.is` bailout。
- **大列表**：每个 item 都 `find` 是 O(n)，n 个 item 一次通知是 O(n²)；归一化 `Record<id, Task>` + `byId[id]` 降到 O(1)。
- **persist 与 Pinia 持久化插件的对应**：`partialize` ↔ 选择持久化字段；`version` / `migrate` ↔ schema 升级；`merge` 是字段级校验与回退层（Pinia 侧通常要自己写）。
- **旧数据是裸数组的坑**：persist 只在 version 是数字时调用 `migrate`；没有包装的历史数据要先在 storage 适配层归一化。

一句：Vue 的 `watch` 能精细追踪「哪个字段变了」；Zustand 只告诉你「store 变了」，要靠 selector 切片 + `memo` 把「哪个组件该渲染」补回来。

### Day 049 补充：TanStack Query 与 Vue Query

| Vue 生态 | React 生态 | 关键差异 |
|---|---|---|
| Vue Query 的 `useQuery` | TanStack Query 的 `useQuery` | 同一缓存内核；key → Query → observer 模型相同 |
| Pinia 手写缓存 / 失效 | Query 的 `staleTime` / `gcTime` / `invalidateQueries` | Pinia 管自有状态，Query 管服务端副本 |
| `keepPreviousData` | `placeholderData: keepPreviousData` | v5 改名，且不写入缓存 |
| `useFetch` / `useAsyncData`（Nuxt） | `useQuery` / Next.js 预取 | 框架内建 vs 独立缓存层；阶段 4 展开 |

一句：Query ≈ 带生命周期与失效策略的服务端数据仓库；「新鲜度」（staleTime）和「内存保留」（gcTime）是两个时钟，stale 但仍被订阅的缓存不会被回收。

### Day 050 补充：Mutation 与无限查询

| Vue 生态 | React 生态 | 关键差异 |
|---|---|---|
| Vue Query `useMutation` | TanStack Query `useMutation` | 同一套 `onMutate` / `onError` / `onSettled` 语义 |
| Pinia action 手动改良 state + 回滚 | `onMutate` + `setQueryData` + `onError` 回滚 | Pinia 改自有状态；Query 改服务端缓存副本，失败必须恢复快照 |
| Vue Query `useInfiniteQuery` | `useInfiniteQuery` | v5 必填 `initialPageParam`；`getNextPageParam` 返回 null/undefined 结束 |
| VueUse `useInfiniteScroll` | `IntersectionObserver` + `fetchNextPage` | 一个负责触发，一个负责分页状态与缓存 |

一句：写操作后缓存必须显式同步（失效或校准）；乐观更新是缓存级，React 19 的 `useOptimistic` 是组件 / Action 级。

### Day 051 补充：依赖查询、预取与 SSR 水合

| Vue / Nuxt | React | 关键差异 |
|---|---|---|
| Vue Query `enabled` | `useQuery({ enabled })` | 禁用时 `status: pending` / `fetchStatus: idle`；用 `fetchStatus` 区分「未启用」和「请求中」 |
| Nuxt `useAsyncData` / `useFetch` | server QueryClient → `dehydrate` → `HydrationBoundary` | Nuxt 框架内建 SSR 数据传递；React 独立库需自己接线 |
| Vue Router `beforeEnter` / `onServerPrefetch` | 路由 loader / `queryClient.query` | 都在渲染前取数；Query 还可用 hover 预取 |
| `swrv`（SWR 的 Vue 版） | SWR | 同为轻量 stale-while-revalidate；Query 的缓存与写操作能力更完整 |

一句：React 侧 SSR 的核心是「每请求一个 QueryClient → dehydrate → 客户端 HydrationBoundary」；预取的 `staleTime` 只影响那次 fetch，组件挂载时按组件自己的 `staleTime` 判断是否再请求。

### Day 052 补充：数据层与 API Client

| Vue / Nuxt | React | 关键差异 |
|---|---|---|
| axios 实例 + interceptors | `createHttpClient` + 组合函数 | axios 内建拦截器；fetch client 自己组合 auth / 日志 / 错误归一化 |
| `ofetch` / Nuxt `$fetch` | typed client + `ApiError` | `$fetch` 自带 SSR、解析、错误；React 侧通常自己封装 |
| Pinia action 里 `$fetch` + 手写 loading | API 模块 + `queryOptions` | Pinia 管客户端状态；服务端副本交给 Query 层 |
| Vue Query `queryOptions` | TanStack Query `queryOptions` | 同一套 key / queryFn 复用思路 |
| `onCleanup` / AbortController | Query `signal` + `AbortSignal.any` | 都靠 AbortSignal；Query 在查询过期 / inactive / cancelQueries 时 abort |

一句：React 数据层的核心是「分层 + 归一化」——client 只管传输并把失败归一化成 `ApiError`，API 模块做 DTO 校验与映射，Query 层管缓存与 retry predicate，`signal` 从 Query 一路透传到 fetch。

### Day 053 补充：实时数据与缓存同步

| Vue / Nuxt | React | 关键差异 |
|---|---|---|
| VueUse `useEventSource` / `useWebSocket` | 自写 Hook 封装 `EventSource` / `WebSocket` + 重连 | VueUse 内建自动重连；React 侧在 `useEffect` 中订阅并 cleanup |
| `onScopeDispose` / `onUnmounted` | `useEffect` cleanup | 都要移除监听、close、清 timer；StrictMode 双挂载要求 cleanup 干净 |
| Pinia 直接改列表 | Query `setQueryData` / `invalidateQueries` | 别在 Pinia 再存一份服务端列表；事件写入 Query 缓存 |
| Vue Query `queryClient.setQueryData` | 同名 API | 缓存核心一致；补丁需不可变更新、幂等、版本防乱序 |
| Nuxt SSR 首屏 + 客户端订阅 | SSR 首屏 + 客户端订阅 | 实时连接只能在客户端建立；SSR 只负责首屏快照 |

一句：实时数据是服务端缓存的另一个写入方——高频单条用 `setQueryData` 补丁，低频/复杂/重连用 `invalidateQueries` 校准；断线靠退避重连、`Last-Event-ID` 续传、轮询兜底。

## 三、生命周期对照

| Vue | React | 说明 |
|---|---|---|
| `setup` | 函数组件体 | **render 阶段，必须纯**，不要发请求/改 DOM |
| `beforeCreate` / `created` | 函数组件体 | 初始化逻辑放在模块层或自定义 Hook |
| `beforeMount` | render | React 先 render 再 commit |
| `mounted` | `useEffect(..., [])` / `useLayoutEffect` | 依赖 DOM 测量用 layout effect |
| `beforeUpdate` | render | — |
| `updated` | `useEffect`（无依赖） | 很少需要；通常说明状态设计有问题 |
| `beforeUnmount` | Effect cleanup | 清理订阅、定时器、请求 |
| `unmounted` | Effect cleanup | — |
| `activated` / `deactivated` | `<Activity>` 隐藏/显示 | 隐藏时 effect 会卸载，状态保留 |
| `onErrorCaptured` | Error Boundary | 不能捕获事件回调和异步错误 |

**StrictMode 提醒**：开发环境会故意双调用 render 和 Effect（setup → cleanup → setup），用来暴露副作用问题。生产环境不会。

## 四、代码对照：计数器

```vue
<!-- Vue -->
<script setup lang="ts">
import { ref, computed } from 'vue'
const count = ref(0)
const double = computed(() => count.value * 2)
</script>

<template>
  <button @click="count++">{{ count }} / {{ double }}</button>
</template>
```

```tsx
// React
import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)
  const double = count * 2 // 渲染期派生，不需要 useMemo

  return (
    <button onClick={() => setCount(c => c + 1)}>
      {count} / {double}
    </button>
  )
}
```

## 五、代码对照：监听 vs Effect

```ts
// Vue：监听状态变化
watch(key, () => {
  localStorage.setItem('key', key)
})
```

```tsx
// React：同步外部系统
useEffect(() => {
  localStorage.setItem('key', key)
}, [key])
```

```tsx
// React：用户事件触发，不需要 Effect
function handleKeyChange(next: string) {
  setKey(next)
  localStorage.setItem('key', next)
}
```

**判断标准**：由用户交互直接引起 → 放事件处理；需要与外部系统保持同步 → 放 Effect。

## 六、常见错误类比（高频踩坑）

1. **把 `useRef` 当 Vue 的 `ref`**：改 `.current` 不会触发渲染，只适合存 DOM/定时器/可变值。
2. **直接修改 state**：`items.push(x)` 不会触发更新；用 `[...items, x]`、`map`、`filter`、`toSpliced`。
3. **把 `useEffect` 当 `watch`**：Effect 是“同步外部系统”，不是“监听 state 做派生”。派生优先在 render 中算。
4. **依赖数组乱写**：漏依赖导致闭包旧值；优先函数式更新、把逻辑移进 Effect、必要时 `useEffectEvent`。
5. **`computed` 一律换成 `useMemo`**：React 每次渲染直接算更简单；`useMemo` 是性能优化，不是语义。
6. **生命周期硬套**：React 没有精确的 `mounted/updated`；按“渲染 + 提交 + 同步”思考。
7. **index 作为 key**：列表重排/插入时状态错位；用稳定 id。
8. **Context 当 Pinia 用**：Context 值变化会让所有消费者重渲染；拆分 Context、下移 Provider、或换外部 store。
9. **双向绑定思维**：React 单向数据流，受控组件要显式 `onChange`。
10. **模板自动解包**：React 中 `ref` 不会自动 `.value`；`useState` 读的是快照。
11. **事件写法**：`onClick={handle}` 而不是 `onClick="handle()"`；事件对象是合成事件。
12. **样式作用域**：`scoped` 不会自动出现；用 CSS Modules/Tailwind/CSS-in-JS。
13. **条件调用 Hook**：Vue composable 可以在条件里调用，React Hook 不行；这来自 Hook 链表的实现方式。
14. **重渲染直觉**：Vue 精确更新依赖；React 默认重渲染整个组件子树，靠拆分、状态下移、memo/Compiler 优化。
15. **异步组件/路由**：React 需要 `lazy` + `Suspense`，或使用框架路由的懒加载。
16. **HOC 写在 render 里**：每次 render 产生新组件类型 → 子树卸载重挂载；HOC 在模块顶层创建。
17. **headless 等于无样式**：核心是状态、交互行为与 a11y（aria / 键盘 / 焦点），不是删掉 CSS。

## 七、建议的学习方式

1. 每学一个 React 概念，写一个 Vue/React 双实现，记录差异。
2. 先只用 React 原生能力（useState/useReducer/Context/Effect），不要过早引入 Zustand/useMemo。
3. 遇到“为什么和 Vue 不一样”时，回到更新模型：**依赖追踪 vs 组件重渲染**。
4. 把新发现的差异补充到本文件，形成自己的对照手册。
