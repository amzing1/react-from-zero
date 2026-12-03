# Day 030 · 阶段 1 闭卷测验（作答卷）

> 阶段：1 · React 核心 | 日期：2026-12-03 | 时限：45 min | 总分：100 | 目标：≥ 80
>
> 规则：不查笔记、代码、文档；先写关键词再展开；代码题写关键片段即可；不确定的题写「不确定」，不要空着。
> 答完保存本文件，告诉 Claude「测验已完成」；可以按 Part 分批作答、分批交。

---

## Part A · 机制与状态（40 分，建议 18–20 min）

### A1（10 分）更新模型与性能

1. Vue 的依赖追踪精确到哪一层？触发后执行什么？React 为什么默认重渲染整棵子树？reconcile 做什么？
2. 列出跳过子组件重渲染的三种手段；`useMemo` 为什么不算？
3. `memo` 的浅比较规则与失效场景；Context 变化能穿透 memo 吗？为什么？
4. React Compiler 自动做什么？哪些场景仍需手写 `memo` / `useMemo`？
5. Profiler 的 `actualDuration` 与 `baseDuration` 分别说明什么？

**我的答案：**
1. 属性，订阅了该属性的副作用函数，react 无法知道渲染边界，根据刚生成的 elementTree 和 fiber tree 做比较
2. memo / 状态下移 / children引用稳定，useMemo只是缓存计算结果
3. 通过 object.is 比较props中的每一项，所有项都为 true 才bailout, 失效场景传入内联对象/派生对象/context，能，context是单独通道
4. memo / useMemo / useCallback，第三方库，第三方库中的可变对象，性能要求高的场景需手动处理
5. 渲染实际时长/基础时长



---

### A2（10 分）render / commit / 快照 / 批处理

1. render 与 commit 各做什么？render 为什么必须纯？commit 四子阶段？哪个可中断？
2. StrictMode 开发环境 render / commit / Effect 各几次？生产呢？双调用的目的？
3. 三次 `setN(n + 1)` 与三次 `setN(x => x + 1)`（初始 0）分别得到什么？写出更新队列过程。
4. 事件处理里为什么读不到刚 set 的新值？React 17 vs 18+ 的批处理范围；`flushSync` 的作用与代价。

**我的答案：**
1. render: 执行组件函数 -> 生成 elementTree -> reconcile -> diff; commit: 执行 dom 更新以及一些副作用逻辑，before mutation -> mutation -> layout -> passive; render可能多次重复执行或被中断， render可中断
2. 2 / 1 / 2， 1/1/1，使得副作用成倍放大
3. 1 / 3，set(1)->set(1)->set(1), [fn,fn,fn] -> 3
4. 因为状态是快照，在下次 render 后才能得到新值，17 只有事件回调 18新支持了异步/dom原生，flushSync中断当前批处理，使得回调直接进入 render 流程，代价：阻塞渲染性能消耗


---

### A3（10 分）状态设计、reducer 与 Context

1. 状态分区判据是什么？为什么「变化频率」不是首要判据？项目 B 的任务数据 / 筛选 / 草稿 / 派生值各放哪？
2. `useState` vs `useReducer` 的选型；reducer 为什么必须纯？连续两次 dispatch，render 几次、reducer 执行几次？
3. 判别联合 + `never` 如何消灭不可能状态？
4. Context value 变化时哪些组件重渲染？`React.memo` 能挡住吗？三种优化；state/dispatch 拆分的原因；Vue provide/inject 的差异。

**我的答案：**
1. 共享范围/所有权，是否能在render中派生，是否需要跨路由持久化，更新频率，比如购物车更新频率不大但必须是全局组件，context/state/state/派升值
2. 简单状态 useState, 当状态逻辑变得绕，状态互相流转互相依赖时就用 reducer，reducer会在render中执行，可能会多次执行或中断重新执行，1，2
3. 编译期间发现
4. 使用了 usecontext 的组件, 挡不住，拆分后，dispatch引用稳定，只订阅了dispatch的组件不会受到state变化影响，vue 可以 provide 响应式数据，而 react 只能通过provide state+callback 完成响应式


---

### A4（10 分）不可变、表单与受控

1. `useState(expensive())` vs `useState(() => expensive())` 的执行次数；StrictMode 差异。
2. 为什么直接 mutation 不触发更新？`Object.is` 与 bailout 的关系；写一个嵌套对象的不可变更新。
3. 受控 vs 非受控；只写 `value` 不写 `onChange` 会怎样？文件输入为什么必须非受控？
4. 多字段 state 怎么组织？radio / checkbox / select / textarea 各注意什么？错误对象为什么不进 state？`v-model` 与 `.trim` / `.number` / `.lazy` 的对应？

**我的答案：**
1. n/1,2n/2
2. 通过object.is判断前后状态，通过object.is比较前后状态，true 则 bailout，setState({...a, b: {...c, d: 'd}})
3. 受控:状态控制dom，非受控：从dom获取状态，输入没反应，浏览器文件输入value只读
4. 通过一个对象组织，radio: value控制值，checked判断是否选中，checkbox：checked, select，通过option的value，textarea:value, 错误对象可以派生得到，value/onchange, e.target.value.trim(), Number(e.target.value)

---

## Part B · 副作用、Hook 与 Ref（30 分，建议 13–14 min）

### B1（10 分）useEffect

1. 依赖三种写法（不传 / `[]` / `[a,b]`）的语义；比较规则；内联对象 / 函数为什么每次执行；`ref.current` 为什么不算依赖？
2. cleanup 的时机；StrictMode 挂载 setup → cleanup → setup 的目的；闭包陷阱的三种解法。
3. 请求竞态怎么产生？ignore flag 与 AbortController 的区别？success 分支为什么也要守卫？
4. 「你可能不需要 Effect」的判据；列举 4 类坏 Effect 与替代；哪些 Effect 是合理的？

**我的答案：**
1. 每次render都执行，挂载的时候执行，a/b object.is判断返回false时执行，object.is 逐项判断，每次render都是新地址， ref 引用稳定
2. 挂载/重新setup前，放大副作用便于发现问题，函数式更新，ref,将状态放进依赖
3. 前一个请求后返回，忽视过期请求返回的数据/取消请求，取消请求并不能使已经返回的promise状态变为 rejected
4. 在 effect 中设置新状态，直接派生；通过 effect 执行父组件回调，直接写在事件里；通过 effect 重置子组件状态，key; effect用于同步外部系统是合理的，如组件变化引起的dom更新，订阅，第三方库，埋点等


---

### B2（10 分）自定义 Hook 与数据流

1. 自定义 Hook 的本质与三条规则；条件调用为什么报错（fiber hook 链表）？
2. `useDebouncedValue` 的实现与坑；与 `useDeferredValue` 的区别；为什么 deferred 不能替代取消请求？
3. `useLocalStorage` / `useFetch` 的边界（SSR、异常、竞态、卸载、Abort）；为什么生产用 TanStack Query？
4. Vue composable 与 React Hook 的本质差异。

**我的答案：**
1. 本质：共享逻辑不共享状态，规则：use开头/顶层调用/互相引入，hook是通过链表保存的，条件调用会导致第n个hook对应到第n+1个fiber
2. useeffect+settimout+cleanup，useDeferredValue用于提升渲染性能，不搭嘎
3. uselocalstorage: json解析/版本/初始值，usefetch: ssr/异常/竞态/卸载/abort，帮我们处理好了边界缓存等各种问题
4. 响应式系统，快照 + 主动更新 + 手动确定依赖


---

### B3（10 分）Ref、DOM 与命令式 API

1. ref vs state；为什么改 `ref.current` 不触发渲染；`useRef(expensive())` 与 `useState(() => expensive())` 的求值差异。
2. DOM ref 何时赋值？render 期间为什么不能读写？ref callback cleanup 在 React 19 / StrictMode 下的行为？
3. React 19 ref-as-prop 与 `forwardRef`；`useImperativeHandle` 的适用场景与依赖；Vue `ref()` / 模板 ref / `defineExpose` 的对应。

**我的答案：**
1. ref: 持久存在，可以修改current属性，不影响渲染；state: 快照，不能修改属性，setstate会触发渲染。没有 dispatch，每次render都执行方法，但抛弃后续计算结果；只计算挂载时的一次，后续不执行
2. commit layout, 第一次是null后续是前一次render的快照， 自动返回null, strictmode也有setup->cleanup->setup
3. ref-as-prop出来后可以不再使用forwardRef了，父组件需要调用子组件的场景可用到，依赖就是子组件需要给父组件使用的状态，usestate/ref/useImperativeHandle


---

## Part C · 组件设计、边界与挑错（30 分，建议 12–13 min）

### C1（10 分）组件模式

1. 四种模式（compound / render props / HOC / headless）的适用边界；compound 为什么用 Context；受控 / 非受控 API 怎么写？
2. render props 与 Hook 的取舍；HOC 的问题与剩余场景；Vue 插槽 / Mixin / composable 的对应；headless 的 a11y 要点。
3. Tabs 的 aria / 键盘 / focus 管理要点。

**我的答案：**
1. compound: 内部组件需要共享状态/父组件需要根据子组件状态渲染内容/横切逻辑/逻辑+a11y与样式分离；避免props透传绑架组件设计；受控：value/onValueChange，非受控：defaultValue初始化内部状态
2. 纯逻辑用hook，需要用到子组件状态动态渲染用render props，hoc问题：嵌套地狱/同名props/ref，横切逻辑如 error boundary可以使用，children；role，area等dom属性需要一一对应，可以通过键盘操作页面等
3. 0 是当前，可以通过tabel键到下一个tab

---

### C2（10 分）TypeScript 组件 API

1. 泛型 `List<T>` 的推断来源与约束；`.tsx` 箭头泛型坑；`memo()` 对泛型的影响；Vue `generic="T"` 的对应。
2. 多态 `as` 的 Props 组合（`Omit` 的两个作用）；ref 为什么写成 `{ ref?: RefOf<C> }`；内部断言如何隔离？
3. 判别联合 + `never` 消灭非法组合；`ComponentProps` 家族与 React 19 ref-as-prop。

**我的答案：**
1. 来源于使用者，约束通过extend，会被识别为jsx用<T,>，组件类型退化为普通组件类型，function<T>
2. 防止props同名交叉为never，防止as传给dom，ref非必穿，const Component = as ?? 'div'
3. case default: const v: never = action; ComponentProps / ComponentPropsWithRef / ComponentPropsWithoutRef / ElementType，ref-as-prop使得 ref 可以作为普通 prop 传递


---

### C3（10 分）边界、性能与挑错

1. Error Boundary 捕获哪些错误、不捕获哪四类？为什么函数组件不能做？`getDerivedStateFromError` / `componentDidCatch` 的分工？
2. `reset` / `key` / `resetKeys` 的语义与取舍；retry 为什么可能立刻再报错；Suspense 与 Error Boundary 的分工；lazy 的命名导出与 chunk 失败处理。
3. 下面代码至少有 4 个问题，指出并给出修复方向：

```tsx
function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const config = { pageSize: 10 }

  useEffect(() => {
    setLoading(true)
    fetch(`/api/users?q=${query}`)
      .then((res) => res.json())
      .then((data) => {
        setResults(data)
        setLoading(false)
      })
  }, [query, config])

  const filtered = useMemo(
    () => results.filter((u) => u.name.includes(query)),
    [],
  )

  return <List items={filtered} />
}
```

4. Profiler 定位重渲染的流程；Compiler 之后手写 memo 的边界。

**我的答案：**
1. render/生命周期，不捕获事件回调/异步/dom，函数组件没有 getDerivedStateFromError(获取错误,return错误状态) componentDidCatch(commit期，打印错误，上报错误) 两个生命周期钩子
2. reset:重置边界组件自身错误状态，key：重新挂载边界组件树，resetKeys：通过effect根据传入的props/context来执行reset，可能错误在模块顶层，retry后错误还在，suspense 管理加载中的展示，error boundary管理发生错误时的展示，const Named = () => import('./page').then(mod => ({default: mod.Named})), chunk失败需要刷新或者写一个自动重试加载的函数
3. loading,results用判别联合，filtered直接派生，filter 依赖没有，useEffect config依赖每次render都是新对象且没有用到


---

## 交卷

- [x] Part A 已完成
- [x] Part B 已完成
- [x] Part C 已完成

> 完成后告诉 Claude「测验已完成」；若只完成部分，注明完成了哪些 Part。

---

## 阅卷记录（2026-12-03）

**总分：74.9 / 100（目标 ≥ 80，未通过）**

| 题 | 得分 | 主要问题 |
|---|---|---|
| A1 | 9.0 | Compiler 场景 / Profiler 定义偏简 |
| A2 | 8.5 | 漏 render 纯度原因；更新队列只写结果 |
| A3 | 7.5 | 判别联合 + never 只答「编译期发现」；Context 优化只答拆分 |
| A4 | 7.5 | 嵌套不可变更新语法错误；`.lazy` 未答 |
| B1 | 7.0 | ref.current 不是依赖的原因错；闭包三解法不完整；坏 Effect 只列 3 类 |
| B2 | 7.25 | 条件调用机制说成「对应到第 n+1 个 fiber」；deferred 区别过简 |
| B3 | 7.0 | React 19 ref callback cleanup 说成「自动返回 null」；Vue ref 映射不完整 |
| C1 | 6.8 | Tabs 只答 tabindex 0 与 Tab 键；漏方向键 / roles / focus |
| C2 | 8.0 | 内部断言隔离未答；Vue generic 映射偏简 |
| C3 | 6.3 | lazy 命名导出缺 `lazy()`；代码挑错漏竞态 / 错误处理；C3.4 未作答 |

**必须补的点**：render 纯度、判别联合 + never、嵌套不可变、ref.current 依赖、React 19 ref cleanup、Tabs a11y、lazy 命名导出、代码挑错中的竞态与错误处理、Profiler / Compiler。

**判定**：未达 80，030 保持进行中；先补强，再做 B 卷重测。
