# Day 030 · 阶段 1 闭卷测验 B 卷（作答卷）

> 阶段：1 · React 核心 | 日期：2026-12-03 | 时限：45 min | 总分：100 | 目标：≥ 80
>
> **12-04 调整**：本卷原为全量镜像，重复题过多。已答的 A / B 部分作为补测证据（58.5 / 70）；C 部分不再要求整段作答，改用定向单点补测（见 `day-030a.md`）。复测原则：只考失分点，已答对的内容跳过。
>
> 规则：不查笔记、代码、文档；先写关键词再展开；代码题写关键片段即可；不确定的题写「不确定」，不要空着。
> 本卷不考 a11y（按用户要求），不考测试细节（按用户要求）。

---

## Part A · 机制与状态（40 分，建议 18–20 min）

### A1（10 分）render / commit / StrictMode / Profiler

1. render 的三个性质（可重复、可丢弃、可中断）分别意味着什么？为什么 render 里不能发请求或写 DOM？
2. commit 四个子阶段分别做什么？哪个阶段可中断？
3. StrictMode 开发环境 render / commit / Effect 各几次？生产呢？双调用的三个目的？
4. Profiler 的 `actualDuration` 与 `baseDuration` 分别说明什么？Compiler 之后仍需手写 memo 的三类场景？

**我的答案：**
1. 意味着render必须要纯，render里发请求可能一次render发出多个请求，比如创建post，添加 dom 也可能一次创建了多个 dom
2. before mutation: 执行 dom 之前的逻辑，mutation: 修改dom，layout: 绘制之前的逻辑 uselayouteffect 回调在这里执行 passive: 绘制之后的逻辑，useeffect回调在这里执行，passive可中断
3. 2/1/2；1/1/1；放大副作用来暴露可能出现的问题
4. 渲染当前子树实际花费的时间，不采用memo渲染子树需要的时间，第三方库的实例，第三方库的可变对象，复杂场景下



---

### A2（10 分）快照、批处理与更新队列

1. `setState` 后立刻读 state 为什么读到旧值？「快照」具体指什么？
2. React 17 vs 18+ 的批处理范围？`flushSync` 做什么？代价是什么？
3. 初始 0，三次 `setN(n + 1)` 与三次 `setN(x => x + 1)` 分别得到什么？写出更新队列过程。
4. `useState(expensive())` vs `useState(() => expensive())` 的执行次数？StrictMode 差异？

**我的答案：**
1. 状态是快照，当前render下所有的状态在render开始的时候就已经确定了
2. 17 render/事件回调 18在17基础上加了异步/dom原生事件/settimout等定时器，flushsync停止当前批处理，强行使其回调触发render(回调内可以批处理),代价是阻塞渲染，性能消耗
3. 1/3，set(1)->set(1)->set(1), [cb,cb,cb] -> 3
4. 每次render都执行1次/挂载时执行一次，strictMode，每次render执行2次/挂载时执行2次


---

### A3（10 分）状态设计、reducer 与 Context

1. 状态分区判据（至少 3 条）；为什么「变化频率」不是首要判据？项目 B 的任务数据 / 筛选 / 草稿 / 派生值各放哪？
2. `useState` vs `useReducer` 的选型；reducer 为什么必须纯？连续两次 dispatch，render 几次、reducer 执行几次？
3. 写一个判别联合 `SearchState`（idle / loading / success / error，带 `query` / `data` / `message`），并在 `switch` 的 `default` 写 `never` 检查；说明联合类型、判别字段、`never` 各自负责什么。
4. Context value 变化时哪些组件重渲染？`React.memo` 能挡住吗？三种优化；state/dispatch 拆分的原因。

**我的答案：**
1. 共享范围/所有权，能否派生，是否需要跨路由持久化，变化频率，因为有些状态变化频率不高但许多组件都需要使用，context/state/state/render中的普通变量派升值
2. 简单状态useState,当状态开始变得绕的时候用reducer, reducer会在render中执行，render1次，reducer两次
3. 联合类型负责枚举所有可能状态(互斥)以及该状态下的字段类型，判别字段负责区分类型，类型收窄，never负责在编译器检查，防止后续添加新的type,但action中未处理
```
  type SearchState = { type: 'idle' } | {type: 'loading', query: string} | {type: 'success', query: string, data: Data } | {type: 'error', query: string, message: string }
  default: {
    const c: never = action;
    throw new Error('action is never!')
  }
```
4. 所有使用 usecontext 的后代组件，不能，context拆分，children提升，useMemo引用稳定，dispatch引用稳定，只订阅了dispatch的组件不会因为 state更新而重渲染


---

### A4（10 分）不可变、表单与受控

1. 为什么直接 mutation 不触发更新？`Object.is` 与 bailout 的关系？
2. 写嵌套不可变更新：把 `user.address.city` 改为 `'Shanghai'`。
3. 受控 vs 非受控；只写 `value` 不写 `onChange` 会怎样？文件输入为什么必须非受控？
4. 多字段 state 怎么组织？radio / checkbox / select / textarea 各注意什么？`v-model` 的 `.trim` / `.number` / `.lazy` 怎么实现？错误对象为什么不进 state？

**我的答案：**
1. 需要通过setState触发更新，并且前后state必须通过object.is比较为false，当object.is返回true则bailout
2. setState({...user, address: {...user.address, city: 'Shanghai'}})
3. 受控：外部状态控制dom，非受控：内部状态控制dom, 输入无效，浏览器文件输入 value只读
4. 通过一个大的formState组织，value/checked, e.target.value.trim()/Number(e.target.value)/onblur,错误对象可直接派生

---

## Part B · 副作用、Hook 与 Ref（30 分，建议 13–14 min）

### B1（10 分）useEffect

1. 依赖不传 / `[]` / `[a,b]` 的语义与比较规则；内联对象 / 函数为什么每次执行；`ref.current` 为什么不能作为依赖？
2. cleanup 的执行时机；StrictMode 挂载 setup → cleanup → setup 的目的；闭包陷阱三解法及适用场景。
3. 请求竞态怎么产生？ignore flag 与 AbortController 的区别？success 分支为什么也要守卫？

**我的答案：**
1. 每次render都执行/挂在执行一次/a,b任意一个object.is判断为false就执行，内联对象/函数每次render都是新地址，修改ref不触发effect执行，但别的依赖引起render后又可能额外增加一次渲染
2. 挂载/重新setup前，放大副作用方便发现问题，函数式更新/状态加入依赖/useRef
3. 前一个请求后返回，忽视过期请求结果/取消请求，无法使已经返回的promise状态变为rejected

---

### B2（10 分）自定义 Hook 与数据流

1. 自定义 Hook 的本质与三条规则；条件调用为什么会报错（hook 链表）？
2. `useDebouncedValue` 的实现要点与坑；与 `useDeferredValue` 的区别；为什么 deferred 不能替代取消请求？
3. `useLocalStorage` / `useFetch` 的边界（SSR、异常、竞态、卸载、Abort）；为什么生产用 TanStack Query？

**我的答案：**
1. 本质逻辑抽离状态不复用，use开头/顶层调用/互相引用，hook链表保存，条件调用会使得第n个hook关联到第n+1个fiber
2. useEffect+settimout+cleanup+clearTimout, useDeferredValue用于提升一些场景下的渲染性能
3. json解析/过期版本/初始值，SSR、异常、竞态、卸载、Abort，内部处理了竟态缓存ssr等问题


---

### B3（10 分）Ref、DOM 与命令式 API

1. ref vs state；为什么改 `ref.current` 不触发渲染？`useRef(expensive())` 与 `useState(() => expensive())` 的求值差异？
2. DOM ref 何时赋值？render 期间为什么不能读写？React 19 ref callback 返回 cleanup 与不返回 cleanup 的行为差异；StrictMode 下？
3. React 19 ref-as-prop 与 `forwardRef`；`useImperativeHandle` 的适用场景与 deps；Vue `ref()` / 模板 ref / `defineExpose` 的映射。

**我的答案：**
1. react不观察ref,useRef每次render都求值，挂载时使用结果后续抛弃结果，useState(() => expensive()) 只在render执行一次
2. commit layout,第一次是null,后续是前一次render的快照，返回cleanup则卸载时执行cleanup，不反悔执行callback(null), strictMode下 setup->cleanup->setup
3. ref-as-prop可以完全代替forwardRef，父组件需要使用子组件的状态或者方法，deps是依赖数组，useState / ref / useImperativeHandle


---

## Part C · 组件设计、边界与挑错（30 分，建议 12–13 min）

### C1（10 分）组件模式

1. 四种模式（compound / render props / HOC / headless）的适用边界；compound 为什么用 Context；受控 / 非受控 API 怎么写？
2. render props 与 Hook 的取舍；HOC 的问题与剩余场景；Vue 插槽 / Mixin / composable 的对应。
3. headless 的核心是什么？为什么组件库 / 设计系统适合 headless？受控 / 非受控切换在自定义组件上要注意什么？

**我的答案：**



---

### C2（10 分）TypeScript 组件 API

1. 泛型 `List<T>` 的推断来源与约束；`.tsx` 箭头泛型坑；`memo()` 对泛型的影响；Vue `generic="T"` 的对应。
2. 多态 `as` 的 Props 组合（`Omit` 的两个作用）；ref 为什么写成 `{ ref?: RefOf<C> }`；内部断言如何隔离？
3. 判别联合 + `never` 消灭非法组合；`ComponentProps` 家族与 React 19 ref-as-prop。

**我的答案：**



---

### C3（10 分）边界、性能与挑错

1. Error Boundary 捕获哪些错误、不捕获哪四类？为什么函数组件不能做？`getDerivedStateFromError` / `componentDidCatch` 的分工？
2. `reset` / `key` / `resetKeys` 的语义与取舍；retry 为什么可能立刻再报错；Suspense 与 Error Boundary 的分工；lazy 的命名导出与 chunk 失败处理。
3. 下面代码至少有 4 个问题，指出并给出修复方向：

```tsx
function TodoPanel({ listId }: { listId: string }) {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)
  const filter = { status: 'open' }

  useEffect(() => {
    setLoading(true)
    fetch(`/api/lists/${listId}/todos?status=${filter.status}`)
      .then((res) => res.json())
      .then((data) => {
        setTodos(data)
        setLoading(false)
      })
  }, [listId])

  const visible = useMemo(
    () => todos.filter((t) => t.status === filter.status),
    [],
  )

  return <TodoList todos={visible} loading={loading} />
}
```

**我的答案：**



---

## 交卷

- [x] Part A 已完成
- [x] Part B 已完成
- [ ] Part C 已完成（12-04 起不再要求整段作答，改用定向补测）

> 完成后告诉 Claude「B 卷完成」；若只完成部分，注明完成了哪些 Part。

---

## 阅卷记录（2026-12-04，A / B 部分）

| 部分 | 得分 | 主要问题 |
|---|---|---|
| A1 | 7.0 / 10 | 三性质漏「可丢弃 / 可中断」；误答 passive 可中断；StrictMode 目的只答一条；Compiler 边界只答第三方库 |
| A2 | 9.5 / 10 | 快照、批处理、flushSync、惰性初始化均正确；更新队列过程写得偏简 |
| A3 | 10 / 10 | 判别联合 + never、状态分区、Context 优化均已答对 |
| A4 | 10 / 10 | 嵌套不可变、受控 / 非受控、表单修饰符均正确 |
| B1 | 8.0 / 10 | cleanup 漏「卸载时」；StrictMode 目的不全；闭包三解法用 useRef，未提 useEffectEvent |
| B2 | 6.0 / 10 | 条件调用机制仍说成「第 n 个 hook 对应第 n+1 个 fiber」；useDeferredValue 区别过简 |
| B3 | 8.0 / 10 | useImperativeHandle deps 只答「是依赖数组」；Vue 映射只列名词 |
| **小计** | **58.5 / 70** | 已答部分 83.6%；旧错大多已纠正，剩余为单点表述问题 |

**C 部分处理**：C1 的 a11y 已按用户要求排除；C2 / C3 只抽「内部断言隔离」「代码挑错的错误处理」两个点，并入定向补测。已掌握内容不重复考。
