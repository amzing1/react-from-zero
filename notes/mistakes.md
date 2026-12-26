# 错题与薄弱点

> 规则：每次自测/练习/项目 review 发现的错误都记在这里；按 1/3/7/15 天重测。
> 一条记录只写一个知识点，便于复习。

## 记录模板

| 日期 | 主题 | 我的错误理解 | 正确理解 | 触发场景 | 重测日期 | 状态 |
|---|---|---|---|---|---|---|
| 2026-11-16 | StrictMode 执行顺序 | 开发环境是 render → commit → render，DOM 提交两次 | 双调用发生在 render 阶段（每次 render 都双调用）；commit 只一次；Effect 在首次挂载后 setup → cleanup → setup | Day 002 热身 Q2 | 2026-11-17 | 已复习（11-17） |
| 2026-11-16 | setState 批处理与 render 次数 | 同一事件里两次 setState 会触发两次 render | 自动批处理，一次 render；StrictMode 开发环境把这次 render 双调用，日志才多 | Day 002 检查点 | 2026-11-19 | 已复习（11-20，快照读取正确） |
| 2026-11-16 | 不可变更新 | toggle 时只展开外层数组，内部直接 `v.done = true` | 命中项返回 `{ ...v, done: !v.done }`，其余项返回原引用 | Day 002 Todo review | 2026-11-17 | 已复习（11-17） |
| 2026-11-16 | 数组删除 | `filter(v => v.id === id)` 保留的是要删的项；Vue 笔记中丢弃 filter 返回值 | 删除用 `!==`；`filter` 返回新数组，Vue 中也必须重新赋值 | Day 002 Todo / Vue 笔记 | 2026-11-17 | 已复习（11-17） |
| 2026-11-16 | 重渲染优化手段 | 认为“把 count 提升到组件外”能减少子组件渲染 | 手段是 memo、状态下移、稳定 children element、静态 JSX 提到模块层、React Compiler；把 count 移走等于删掉更新 | Day 002 自测 Q3 | 2026-11-17 | 已复习（11-17） |
| 2026-11-17 | Context value 引用 | 以为 theme 没变，消费者就不会重渲染 | 内联 `value={{ theme, toggleTheme }}` 每次 Provider 渲染都是新对象，`Object.is` 失败，所有消费者重渲染；Context 不按字段追踪 | Day 003 自测 Q3 | 2026-11-20 | 已复习（11-20，value 引用答对） |
| 2026-11-17 | Hooks 调用顺序 | 知道提前 return 不对，但说不出原因 | Hooks 必须按固定顺序/数量调用；条件 return 导致 hook 数量变化，报 `Rendered fewer hooks than expected` | Day 003 自测 Q4 | 2026-11-18 | 已复习（11-18，链表顺序） |
| 2026-11-17 | Modal 生命周期与 Effect 依赖 | 初版 Effect 无依赖数组，在 setup 里根据 open 打印 unmount | 父组件条件挂载；Effect 空依赖挂载一次；mount/unmount 分别在 setup/cleanup 打印 | Day 003 动手 review | 2026-11-18 | 已复习（代码修正 + Activity cleanup 观察一致） |
| 2026-11-18 | useOptimistic | 不知道它的作用 | action 进行期间先展示预期结果，结束/失败后自动回滚；用于点赞、评论、购物车 | Day 004 自测 Q2 | 2026-11-19 | 已复习（11-20，答出乐观更新） |
| 2026-11-18 | RSC 与水合 | 认为 RSC 也由前端水合；Server Component 限制说不全 | Server Component 不进入客户端 bundle、不 hydrate；只有 Client Component 会 hydrate；限制：不能用 state/Effect/DOM/browser API，props 可序列化 | Day 004 自测 Q5 | 2026-11-21 | 未掌握（11-20 自测 Q5 仍说「RSC 无水合」） |
| 2026-11-20 | Vite 8 构建内核 | 认为 build 使用 Rollup | Vite 8 build 内核是 Rolldown（API 兼容 Rollup）；dev 转换器是 Oxc | Day 005 自测 Q1 | 2026-11-21 | 未复习 |
| 2026-11-20 | TypeScript strict 家族 | 只记得 strictNullChecks，把 noUncheckedIndexedAccess 混在一起 | strict 含 8 项；noUncheckedIndexedAccess 是独立选项，索引访问返回 `T \| undefined` | Day 005 自测 Q3 | 2026-11-21 | 未复习 |
| 2026-11-20 | 类型导入选项 | 不知道 verbatimModuleSyntax / erasableSyntaxOnly | 前者强制 `import type`；后者禁止 enum/namespace/参数属性等不可擦除语法 | Day 005 自测 Q4 | 2026-11-21 | 未复习 |
| 2026-11-20 | Vite 8 dev 转换器 | 认为 dev 转换器是 esbuild | Vite 8 dev 用 Oxc，build 用 Rolldown；esbuild 是 Vite 7 及以前 | Day 006 热身 Q1（005 同款错题） | 2026-11-21 | 未复习 |
| 2026-11-20 | StrictMode 执行顺序（回归） | render → commit → render | 开发模式 render 双调用、commit 一次；挂载后 Effect 是 setup → cleanup → setup | Day 006 知识地图 | 2026-11-22 | 未复习（11-16 已纠正，出现回归） |
| 2026-11-20 | React 更新机制 | 新快照与旧快照 diff 决定是否更新 | dispatch 用 `Object.is` 比较新旧 state；不同则调度拥有该 state 的组件实例重渲染；render 返回新元素树，与当前 fiber 树 reconcile；commit 更新 DOM | Day 006 任务 D | 2026-11-22 | 未复习 |
| 2026-11-20 | Hook 顺序的原因 | 因为状态是快照，所以 Hooks 必须固定顺序 | 因为组件函数每次 render 重新执行，hook 状态按调用顺序存在 fiber 链表上；条件调用导致第 N 个 hook 对应错节点 | Day 006 因果链 1 | 2026-11-22 | 未复习 |
| 2026-11-20 | state 的归属 | 调度所有持有该 state 的组件 | state 是组件实例私有；调度拥有该 state 的组件实例，子树默认重渲染，除非 memo/bailout | Day 006 任务 D | 2026-11-22 | 未复习 |
| 2026-11-20 | Context 与 Compiler | Provider 本身导致消费者额外渲染；Compiler 自动补 useMemo/useCallback | Context value 引用变化导致所有消费者重渲染；内联 value 每次新引用；Compiler 在符合 Rules of React、可静态分析时自动 memo 化 value | Day 006 因果链 3 | 2026-11-23 | 未复习 |
| 2026-11-20 | Vue/React 更新粒度 | Vue 的更新细粒度是组件级 | Vue 的依赖追踪是属性级（targetMap 精确到 key），触发范围是读过该属性的 effect；render 执行仍是组件级。React 没有依赖追踪，只有组件树边界，默认重渲染整棵子树，靠 reconcile 找差异 | Day 006 验收复述（两次） | 2026-11-21 | 未复习 |
| 2026-11-20 | useMemo 与 memo | 用 useMemo 跳过子组件重渲染 | useMemo 稳定的是值；跳过子组件渲染需要 React.memo、状态下移、内容提升（children/静态元素），或 Compiler | Day 006 自测 Q2 | 2026-11-21 | 未复习 |
| 2026-11-20 | Vite 8 工具分工 | Oxc 负责依赖预构建，Rolldown 负责压缩混淆 | Oxc 管单文件（解析/转换/压缩）；Rolldown 管多文件（预构建/打包/tree-shaking/chunk） | Day 006 自测 Q4 | 2026-11-21 | 未复习 |
| 2026-11-20 | RSC 水合（回归） | RSC 无水合 | Server Component 永不 hydrate；RSC 中的 Client Component 照常 hydrate；RSC 与 SSR 正交可叠加 | Day 006 自测 Q5；Day 012 到期复习；Day 013 Q8 | 2026-11-25 | 已掌握（11-24，Q8 正确） |
| 2026-11-22 | JSX 编译与组件大小写 | `<div>` 是普通 DOM、`<Foo>` 转 `_jsx`，没答出第一个参数 | `<div>` → `_jsx('div', ...)` 字符串 tag；`<Foo>` → `_jsx(Foo, ...)` 变量引用；大小写是编译器判断 host/组件的信号 | Day 007 自测 Q2 | 2026-11-23 | 已复述（11-22） |
| 2026-11-22 | Fragment 短语法 key | 认为短语法可以加 key | `<>...</>` 不能传 props；`<Fragment key={id}>` 可以 | Day 007 自测 Q4 | 2026-11-23 | 已复述（11-22） |
| 2026-11-22 | Vite 依赖预构建归属 | 漏答预构建归谁 | 预构建是打包行为，Vite 8 归 Rolldown；Oxc 管单文件解析/转换/压缩 | Day 007 自测 Q6 | 2026-11-23 | 未复习 |
| 2026-11-22 | 受控 checkbox | `<input type="checkbox">` 用 `value` 表示勾选状态 | 勾选状态是 `checked`；`value` 是表单提交值；受控 = `checked` + `onChange` | Day 007 动手 review | 2026-11-23 | 已修正（代码） |
| 2026-11-22 | 可选 prop 哨兵 | 用 `footer !== null` 判断可选 prop；修正时又写成 `\|\|` 恒真 | 可选 prop 省略时是 `undefined`；用 `!= null` 或 `!== undefined`；`!=` 宽松相等同时覆盖 null/undefined | Day 007 动手 review | 2026-11-23 | 已修正（代码） |
| 2026-11-22 | 直接调用组件函数 | `{Header()}` 只是绕过了 reconcile 阶段 | 直接在父 render 里执行函数，不创建自己的 fiber；Header 的 Hooks 挂到父 fiber 的 hook 链表，导致顺序/数量错乱；必须写 `<Header />` | Day 008 自测 Q3 | 2026-11-23 | 已复述（11-22） |
| 2026-11-22 | children 优化机制 | 只知道「静态 jsx」；复述成父组件自己 bailout | 外层传入的 children 元素引用稳定；父组件因自身 state 重渲染时，是 **children 子树** 可以 bailout，不是父组件；静态 JSX 提升是同一机制 | Day 008 自测 Q5 | 2026-11-23 | 部分掌握（11-22） |
| 2026-11-22 | Commit 子阶段 | 把浏览器绘制（draw）算作 commit 子阶段 | Commit 四子阶段：beforeMutation → mutation → layout → passive；绘制在 layout 与 passive 之间，由浏览器完成 | Day 009 自测 Q1 | 2026-11-23 | 已复述（11-22） |
| 2026-11-22 | 更新函数批处理 | 009 写 4、012 写 4、013 写 0（正确 1/3）；014 Q5 已答对 | 队列依次执行：0→1→2→3，结果 3；三次 `setN(n + 1)` 结果 1；初始 0 不是一次更新 | Day 009/012/013/014 自测 | 2026-11-25 | 已掌握（11-24） |
| 2026-11-22 | StrictMode 生产环境 | 只答了开发环境双调用，漏生产 | 生产：render 1 次、commit 1 次、挂载 Effect setup 一次；更新时 cleanup → setup | Day 009 自测 Q3 | 2026-11-23 | 未复习 |
| 2026-11-22 | 快照时点 | 认为 commit 完成后旧闭包就能读到新值 | 当前事件处理闭包永远读当次 render 的快照；新值出现在下一次 render 的闭包/JSX 中；setState 只排队 | Day 009 自测 Q4 | 2026-11-23 | 已纠正（11-22） |
| 2026-11-22 | index key 机制 | 只说「React 认为所有 DOM 可复用」，没答出「按位置匹配」；012 仍说「跳过 DOM 更新」；013 Q7 已答对 | index key 表示位置；重排时 key 0 仍匹配 key 0，React 照常 render/reconcile，复用位置 0 的 DOM/组件 state 给新数据；不是跳过更新 | Day 010 自测 Q1；Day 012 周测验 Q5；Day 013 Q7 | 2026-11-25 | 已掌握（11-24） |
| 2026-11-24 | Object.is 与 bailout | 说「比较前后状态是否一致」，没说出「同引用」 | `setItems(items)` 传同一引用；`Object.is(next, current)` 为 true → bailout，不重渲染 | Day 013 自测 Q2 | 2026-11-25 | 已复述（11-24） |
| 2026-11-24 | 嵌套不可变更新 | 只写展开，缺 `profile:` / `address:` 属性名，语法不合法 | 每层都写成 `key: { ...obj.key, ... }`；`{...user, profile: {...user.profile, address: {...user.profile.address, city}}}` | Day 013 自测 Q3 | 2026-11-25 | 已纠正（11-24） |
| 2026-11-24 | 条件挂载 vs 提前 return | 只答了 Hooks 原因，没答生命周期差异 | 条件挂载 = 卸载，state 丢失、Effect cleanup；提前 return = 仍挂载，Hooks 照常执行，state 保留，只是不渲染内容 | Day 013 自测 Q6 | 2026-11-25 | 部分掌握（11-24） |
| 2026-11-24 | 批处理范围 | 把 React 17 的事件处理也说成「不批处理」 | React 17 只在 React 事件处理里批处理；setTimeout/Promise/原生事件不批处理。React 18+ 全部自动批处理 | Day 014 自测 Q1 | 2026-11-25 | 已复述（11-24） |
| 2026-11-24 | flushSync 次数 | 以为 flushSync 固定 render 3 次 | flushSync 退出批处理，按 flush 批次 render：两次独立调用 2 次，三次 3 次；同一回调内仍可合并 | Day 014 自测 Q2 | 2026-11-25 | 已复述（11-24） |
| 2026-11-25 | 受控输入只写 value | 只说「DOM 和状态不同步」 | 只写 value 不给 onChange → 只读 + 开发警告；value 变 undefined/null → 受控/非受控切换警告 | Day 015 自测 Q2 | 2026-11-26 | 已复述（11-25） |
| 2026-11-25 | 文件输入非受控 | 忘记原因 | 浏览器安全限制：file input 的 value 只读，JS 不能设置选中文件；只能用 `e.target.files` / FormData | Day 015 自测 Q4 | 2026-11-26 | 已复述（11-25） |
| 2026-11-25 | v-model 修饰符 | `.lazy` 没答 | `.lazy` 相当于从 input 事件改成 change/失焦；React 用 `onBlur` 或手动控制；trim/number 手动处理 | Day 015 自测 Q5 | 2026-11-26 | 已复述（11-25） |
| 2026-11-25 | Vue provide/inject vs Context | 简化成「Vue 提供响应式数据」；11-26 第二次热身已答出「provide 本身不响应式、响应式来自 ref/reactive」，但 Context 按 Object.is 通知全体消费者仍未提 | Vue provide 可提供任意值，provide/inject 本身不产生响应式；响应式来自 ref/reactive 的追踪。React Context 按 Object.is 比较 value，变化时所有消费者重渲染，无字段级追踪 | Day 017 自测 Q6；Day 018/019 热身 | 2026-11-29 | 部分纠正（11-26） |
| 2026-11-22 | 事件委托位置 | 热身时说监听器挂在 fiber 节点上 | React 17+ 把监听器挂在 createRoot 的根容器 DOM 上；fiber 只是内部数据结构；事件沿 React 树模拟捕获/冒泡 | Day 010 热身 Q3 | 2026-11-23 | 已纠正（11-22） |
| 2026-11-22 | 受控 vs 非受控 | 认为不写 `value` 时重渲染会把值清空 | 非受控的输入值由 DOM 管；重渲染保留，卸载/重挂载才重置；真正的问题是 state 与 DOM 分叉，清除筛选无法清空输入框 | Day 011 自测 Q6 | 2026-11-23 | 部分掌握（11-22） |
| 2026-11-22 | useMemo 滥用 | 在 8 条数据的过滤上用 useMemo，且 selectedTags 每次新数组导致依赖必变 | 便宜计算直接算；useMemo 只在计算贵或需要引用稳定时用；React 19 不默认 memo | Day 011 项目 review | 2026-11-23 | 已修正（11-22） |
| 2026-11-25 | reducer 纯度与 StrictMode | 补测只说"不重渲染/多两条数据"，没说出同引用 bailout 与双调用目的 | reducer 返回同引用 → Object.is 相等 → bailout；StrictMode 开发环境故意双调用，让副作用翻倍暴露纯度问题 | Day 016 补测 Q1 | 2026-11-26 | 已复述（11-25） |
| 2026-11-25 | never 与状态机 | 把 never 当成"消灭不可能状态"的工具 | 消灭不可能状态靠互斥联合成员 + 数据随状态走；never 只做编译期穷尽检查 | Day 016 自测 Q4 / 补测 Q2 | 2026-11-26 | 已复述（11-25） |
| 2026-11-25 | dispatch 队列语义 | 以为 dispatch 立刻执行 reducer；认为执行次数固定；11-26 复测说两次 dispatch reducer 只执行 1 次 | dispatch 把 action 排队，下一次 render 按顺序处理（两个 action 概念上各处理一次）；eager 计算 / StrictMode 使调用次数不是 API 保证 | Day 016 补测 Q3；Day 018 热身 Q2 | 2026-11-29 | 部分掌握（11-26 复测：render 对、reducer 次数错） |
| 2026-11-25 | reducer 内生成随机 id | reducer 里调用 crypto.randomUUID() | 违反"同输入同输出"；StrictMode 双调用生成两个 id；id 在事件处理函数生成并随 action 传入 | Day 016 代码 review | 2026-11-26 | 已修正（11-25） |
| 2026-11-26 | 状态分区判据 | 用「变化频率」解释任务数据放 Context、筛选放本地；11-27 020 热身已完整答出判据 | 首要判据是共享范围 / 所有权：任务数据被多组件读写、多事件修改 → reducer + Context；筛选只服务面板 UI、离开即重置 → 本地；频率是次要因素 | Day 018 自测 Q1；Day 019/020 热身 | 2026-11-29 | 已纠正（11-27 020 热身） |
| 2026-11-26 | 「不订阅 Context」≠「不重渲染」 | 认为没订阅 Context 的 TaskItem 不会重渲染；11-27 复测机制基本正确，漏「稳定 children」 | TaskBoard 订阅 tasks 后重渲染，TaskList / TaskItem 作为子组件被父级重渲染带动；Composer 不重渲染靠稳定 children + 稳定 dispatch | Day 018 自测 Q4；Day 019 复训 Q2 | 2026-11-29 | 部分纠正（11-27 复测） |
| 2026-11-26 | Pinia actions 的映射 | 把 Pinia actions 直接等同于 dispatch | actions ≈ 事件处理 + dispatch；异步在事件 / action 内，reducer 始终同步纯函数；getters 有缓存，render 派生每次重算 | Day 018 自测 Q5 | 2026-11-27 | 待复习 |
| 2026-11-26 | 编辑草稿直接绑 store | 只答「每个 task 都要维护副本」，没说出两种坏结局；11-27 复测只答出一种 | 直接绑 task：① 输入即 mutate，违反不可变；② 每字符 dispatch，全局重渲染且无法取消。本地副本让编辑事务化：保存一次提交，取消即丢弃 | Day 018 自测 Q6；Day 020 热身 Q3 | 2026-11-29 | 部分掌握（11-27 复测） |
| 2026-11-26 | render 期间读 ref | RefVsStateLab 在 JSX 中直接读 `countRef.current` 展示 | render 必须纯；ref 读写放事件 / Effect / callback；要展示时用 state 做快照，点击「读取 ref」再把值 setState | Day 019 review | 2026-11-27 | 已修正（11-27，state 快照） |
| 2026-11-26 | ref callback cleanup | FocusLab 返回 cleanup 但没把 object ref 置 null；attach 日志为空 | React 19 返回 cleanup 后卸载不再传 null；cleanup 里应手动清空存储的 ref；日志打印 node 才能观察 setup → cleanup → setup | Day 019 review | 2026-11-27 | 已修正（11-27，cleanup 置 null） |
| 2026-11-26 | useRef 参数求值 | 答「一个执行函数，一个放函数地址」，没说清 useRef 实参每次 render 都会求值 | useState 的函数参数是惰性初始化器，只在挂载时调用（StrictMode 双调用）；useRef 没有该重载，参数表达式每次 render 先执行，只保留首次结果 | Day 019 检查点；Day 020 热身 Q1 | 2026-11-28 | 已复述（11-27 020 热身） |
| 2026-11-27 | 媒体状态同步 | 认为 play/pause 后手动 toggle state 即可 | 媒体元素的真实状态由事件同步：onPlay / onPause / onEnded / onVolumeChange；play() 返回 Promise 可能被拒绝；UI 状态是外部系统的投影，不是事实来源 | Day 019 热身 Q5 / MediaLab review | 2026-11-28 | 已修正（11-27，代码） |
| 2026-11-27 | 依赖数组与引用 | 020 自测 Q1 只答了 Object.is 比较规则，没答内联对象/函数每次 render 新引用导致 Effect 每次执行；11-28 又把 `useRef` 当作稳定依赖的手段 | 内联对象/函数每次 render 都是新引用 → Object.is 失败 → 每次执行；解法：定义移进 Effect / 组件外、useMemo / useCallback、useEffectEvent（021）；ref.current 变化不触发 Effect，不是稳定依赖的工具 | Day 020 自测 Q1；Day 021 热身 Q1 | 2026-11-29 | 部分纠正（11-28） |
| 2026-11-27 | 订阅 Effect 漏依赖数组 | CleanupLab 初版 Effect 没写 []，等于每次 render 重新订阅 | 只订阅一次的 Effect 必须 [] + cleanup；加 state 展示后能验证 resize 不会重复订阅 | Day 020 代码 review | 2026-11-28 | 已修正（11-27，补 []） |
| 2026-11-28 | useEffectEvent identity | 自测 Q4 答成「identity 稳定」，紧接着又说「放进依赖每次 render 都执行」，自相矛盾 | 官方：identity intentionally changes every render；正因如此禁止放进依赖；最新值靠内部共享 `ref.impl`，不是靠函数稳定；与 useCallback 的「依赖不变则稳定、必须进依赖」相反 | Day 021 自测 Q4；补测 Q1 | 2026-11-29 | 已纠正（11-28 补测正确） |
| 2026-11-28 | 内联依赖的解法 | 热身 Q1 把 `useRef` 当成稳定依赖的手段 | 移进 Effect / 组件外；`useMemo` 稳值、`useCallback` 稳函数；读最新值用 `useEffectEvent` 或 ref 最新值模式；`ref.current` 不参与依赖比较 | Day 021 热身 Q1 | 2026-11-29 | 部分纠正（11-28，解法已讲评） |
| 2026-11-28 | Effect 准入判据与场景 | 自测 Q1 只列了派生、重置两类，漏交互、通知父级、链式、外部 store、初始化 | 判据：组件显示 vs 用户行为；派生→render、重置→key、交互→事件、通知父级→同一事件/受控、链式→合并、外部 store→useSyncExternalStore、初始化→模块级；合法三类：外部系统同步、显示上报、网络同步 + cleanup | Day 021 自测 Q1 | 2026-11-29 | 待复习 |
| 2026-11-29 | 自定义 Hook 规则与条件调用 | 只答出三条规则，未答出条件调用报错机制 | Hook 状态按调用顺序存在 fiber 的 hook 链表；条件 / 循环 / 提前 return 让第 N 个 Hook 对应错节点或数量不足，报 Rendered fewer/more hooks than expected；use 前缀供 ESLint 识别 | Day 022 自测 Q2；补测 Q1 | 2026-11-30 | 部分掌握（11-29 已讲评） |
| 2026-11-29 | 自定义 Hook 返回 object | 把对象新引用说成「造成频繁 render」；修复答 useMemo / useCallback | 对象本身不触发 render；影响 Effect deps、memo、useMemo；调用方解构原始值；useMemo 只在必须整体传递且测量到问题时用；useCallback 稳函数不稳对象 | Day 022 自测 Q3；补测 Q2 | 2026-11-30 | 已纠正（11-29 补测正确） |
| 2026-11-29 | 防抖与 useDeferredValue | 实现没说完，未答两者区别 | useEffect + setTimeout + cleanup；对象引用导致定时器重置；deferred 是并发调度、无固定延迟、可中断 / 放弃；debounce 有固定延迟 | Day 022 自测 Q4；补测 Q3 | 2026-11-30 | 部分纠正（11-29） |
| 2026-11-29 | useFetch vs Query / Vue composable | 只答竞态，Query 与 Vue 对比未答 | Query 负责缓存 / 去重 / 重试 / 失效 / 分页 / SSR；自造 useFetch 只覆盖 loading / error / data + 竞态；Vue composable 组合响应式对象、自动依赖追踪，React Hook 组合 render 快照与调用顺序 | Day 022 自测 Q6；补测 Q3 | 2026-11-30 | 部分掌握（11-29） |
| 2026-11-29 | Error Boundary 捕获范围 | 把 use(promise) reject 说成不捕获 | 边界捕获 render / 生命周期 / 构造函数中的错误；use(promise) reject 在 render 抛出，能被捕获；不捕获事件 / 异步 / SSR / 边界自身 | Day 023 自测 Q1；补测 Q1 | 2026-11-30 | 已纠正（11-29） |
| 2026-11-29 | Error Boundary 重置语义 | 把 reset 说成重置子组件 state；resetKeys 说成重挂载；key 与边界自身报错混淆 | reset 只清边界 error state；子树是否重挂载取决于 fallback 是否卸载；父层 key 强制重挂载边界 + 子树；resetKeys 变化触发 reset（不是 remount）；边界自身抛错需上层边界 | Day 023 自测 Q3；补测 Q2 | 2026-11-30 | 部分掌握（11-29） |
| 2026-11-29 | lazy 命名导出与 Vue 对照 | 命名导出语法写错；Vue 映射未答 | lazy(() => import('./panels').then(mod => ({ default: mod.NamedPanel })))；加载失败由 Error Boundary；Vue onErrorCaptured / defineAsyncComponent / Suspense 对应边界 / lazy / Suspense | Day 023 自测 Q6；补测 Q3 | 2026-11-30 | 部分掌握（11-29） |
| 2026-11-30 | 持久化读写位置 | 把「render 里读 localStorage」与「Effect 写入」混成「每次 render 都执行」 | 读放惰性初始化（每次挂载一次）；写放 Effect 且依赖 `[tasks]`（挂载后 + tasks 变化）；每次 render 执行的是 render 里读外部存储——不纯、可能重复/丢弃、SSR 崩 | Day 024 自测 Q1 | 2026-12-01 | 已纠正（11-30 讲评） |
| 2026-11-30 | 版本 key 的语义 | 认为版本 key 是「让老版本数据依旧可用」 | 版本 key 隔离不兼容结构：新 key 默认忽略旧数据，或写 migration 从旧 key 读取转换；「兼容」靠迁移，不是 key 自动完成 | Day 024 自测 Q2；补测 Q1 | 2026-12-01 | 已纠正（11-30 补测） |
| 2026-11-30 | lazy chunk 失败后的重试 | 两次认为给 Error Boundary 加 key / 调 `reset()` 可恢复 | lazy 对象缓存 rejected payload；`reset()` 只清边界 error；边界 key 不重建 lazy 实例，重新渲染仍抛缓存错误。方案：整页刷新、`lazyWithRetry`、按 attempt 重建 lazy 实例 | Day 024 自测 Q4；补测 Q2 | 2026-12-03 | 基本掌握（11-30 补测正确，需再测） |
| 2026-11-30 | isTask 运行时校验 | 初版只校验 status/priority，缺 id/title 等字段；坏数据会进入列表并在 `toLowerCase` 崩溃 | `JSON.parse` 返回 `unknown`，TS 不保护运行时；逐字段校验并复用 `TASK_STATUSES` / `TASK_PRIORITIES`；回退必须在数据层 | Day 024 代码 review | 2026-12-01 | 已修正（11-30） |
| 2026-11-30 | Context 订阅与 element bailout | 025 检查点答「Tabs 内部 setState 后 Context value 不变、Tab/Panel 不重渲染」，三个「不会」只对了 element 引用不变 | Context value 变化（Object.is）会独立调度所有 `useContext` 消费者，穿透 memo / 同 element bailout；`TabsList` 不消费才跳过，非消费者后代按普通规则 | Day 025 检查点 Q3 | 2026-12-01 | 部分纠正（11-30 讲评） |
| 2026-11-30 | HOC 在 render 内创建 | 把 `withRenderLog(MouseTracker)` 写在 `MouseDemo` 内 | 每次 render 产生新组件类型 → 子树卸载重挂载（state / Effect 重置）；HOC 调用必须在模块顶层；oxlint `react/static-components` 会报 | Day 025 代码 review | 2026-12-01 | 已修正（11-30） |
| 2026-11-30 | 订阅 Effect 漏 `[]`（复发） | `MouseTracker` 与 `useMouse` 两版 Effect 都未传依赖数组 | 只订阅一次的外部系统 Effect 必须 `[]` + cleanup；否则每次 render 摘挂 mousemove 监听；与 020 CleanupLab 同错 | Day 025 代码 review | 2026-12-01 | 已修正（11-30） |
| 2026-11-30 | 受控切换警告范围 | 认为自定义组件在受控/非受控间切换也会触发控制台警告 | 只有原生表单控件（input/select 等）切换会警告；自定义组件静默切换，`value` 从有到 `undefined` 会回退内部 state，来源分叉更隐蔽 | Day 025 自测 Q2 | 2026-12-01 | 部分纠正（11-30） |
| 2026-11-30 | render props 与 Hook | 首测未答；补测答出「Hook 封装逻辑、状态实例私有；父级需要根据子组件状态渲染时用 render props；作用域插槽 ↔ render props」 | render props = 组件管行为、调用方管渲染；Hook = 逻辑复用但每个调用状态独立；跨组件共享状态需 render props / compound + Context / 状态库 | Day 025 补测 S1 | 2026-12-03 | 补测通过（11-30） |
| 2026-11-30 | HOC 典型问题 | 只答嵌套地狱；漏 props 命名冲突、ref 透传、静态属性丢失、render 内创建 | Hooks 取代「逻辑注入型 HOC」，但横切包裹（权限、错误边界、埋点、主题）仍适用；Error Boundary / Suspense 本身不是 HOC | Day 025 自测 Q4 / 补测 S2 | 2026-12-03 | 部分纠正（11-30） |
| 2026-11-30 | headless 定义 | 只答「UI 与逻辑分离」 | 状态 + 交互行为 + 可访问性（aria / 键盘 / 焦点）与样式分离；两种形态：headless hook、无样式 compound；设计系统底座；Vue 对应 VueUse composable + Reka UI | Day 025 自测 Q5 / 补测 S3 | 2026-12-03 | 部分掌握（11-30） |
| 2026-12-01 | 泛型组件推断与约束 | 首测只答「extends 或调用方传入」，漏显式类型参数时机、约束作用与 `memo` 丢泛型 | 推断来自 `items` 元素类型；`<T extends { id: string }>` 可省 `getKey` 并把契约写进类型；空数组 / `any` / 联合类型推断不唯一时用 `<List<User>>`；`.tsx` 箭头泛型写 `<T,>`；`memo()` 与 `React.FC` 会丢泛型 | Day 026 自测 Q1；补测 Q1 | 2026-12-02 | 基本掌握（12-01 补测） |
| 2026-12-01 | 多态组件 props 与 ref | 首测能组合 `Omit` / `RefOf`，但未答 ref 必须包成 `{ ref?: ... }`、内部断言隔离 | `Omit<ComponentPropsWithoutRef<C>, keyof OwnProps \| 'as'>` 防止同名 prop 交叉成 `never`、防止 `as` 进 DOM；ref 写成 `{ ref?: ComponentPropsWithRef<C>['ref'] }`；动态标签的实现断言只留一处并注释，公共签名无 `any` | Day 026 自测 Q2；补测 Q2 | 2026-12-02 | 基本掌握（12-01 补测） |
| 2026-12-01 | 判别联合的 never 穷尽检查 | 首测只答类型上的 `defaultValue?: never`，未答实现里 `default` 分支的 `never` 赋值 | `default: { const exhaustive: never = props }`：新增变体未处理时编译失败；类型运行时擦除，JS / 接口数据仍可能传非法组合，需要运行时兜底 | Day 026 自测 Q3；补测 Q3 | 2026-12-02 | 基本掌握（12-01 补测） |
| 2026-12-01 | 组件 API 的 Vue 对照 | Q5 只答三条原则，Vue `generic` / `defineSlots` / `<component :is>` 映射未答 | `generic="T"` ↔ TS 泛型组件；`defineProps` ↔ `interface Props` + 参数解构；`defineSlots` ↔ `children` / render props 函数类型；`<component :is>` ↔ `as`（运行时动态 vs 编译期收窄）；`defineEmits` ↔ `onXxx` 回调 | Day 026 自测 Q5；补测 Q4 | 2026-12-02 | 已纠正（12-01 补测） |
| 2026-12-01 | 性能对照实验的控制变量 | 027 `RenderCountLab` 初版 `PlainChild` 传变化的 `count`、`MemoChild` 传常量 `3`，渲染差异不能归因于 memo | 对照实验只保留一个变量：两个子组件传相同 props，memo 是唯一差异；日志文案必须可归属到具体组件 | Day 027 代码 review | 2026-12-02 | 已修正（12-01） |
| 2026-12-01 | 订阅 Effect 漏 `[]` 与 cleanup（第三次） | 027 `MemoCostLab` 的 `setInterval` Effect 无依赖数组、无 cleanup，interval 随 render 累积 | `useEffect(() => { const id = setInterval(...); return () => clearInterval(id) }, [])`；StrictMode 的 setup→cleanup→setup 会直接暴露泄漏；与 020 / 025 同错 | Day 027 代码 review | 2026-12-02 | 已修正（12-01），027 收尾复测通过 |
| 2026-12-02 | 重渲染 bailout 清单 | 027 自测 Q1 把 `useMemo` / `useCallback` 当成 bailout，漏 children 引用稳定与同引用 state | bailout 三类：state 同引用、children element 引用稳定、`memo` 浅比较相等；`useMemo` / `useCallback` 不是 bailout，只是让 memo 能比较通过 | Day 027 自测 Q1；补测 Q1 | 2026-12-03 | 已纠正（12-02 补测 1.0） |
| 2026-12-02 | 结构性优化机制 | 027 自测 Q4 只答「减少子组件渲染」，未展开三种手段的机制与实例 | 状态下移缩小重渲染范围；children 引用稳定让子树直接 bailout；拆分隔离无关更新。优先于 memo：零比较成本、从源头解决结构问题；项目 B `TaskComposer` 只订阅 dispatch + 稳定 children | Day 027 自测 Q4；补测 Q2 | 2026-12-03 | 基本掌握（12-02 补测 0.95） |
| 2026-12-02 | Compiler 与 Vue 性能对照 | 027 自测 Q5 0.55；剩余手写场景与 `computed` / `v-memo` 映射不清 | Compiler 默认免手写；仍需手写：第三方稳定引用、外部可变数据、极端性能场景、未启用 Compiler；`computed` ↔ `useMemo`，`v-memo` ↔ `memo`；Compiler 编译期静态分析 vs Vue 运行时依赖追踪 | Day 027 自测 Q5；补测 Q3 | 2026-12-03 | 已纠正（12-02 补测 0.9） |
| 2026-12-03 | debounce / throttle / useDeferredValue 选型 | 首测只列场景未对应方案；deferred 只说「低优先级」 | debounce 停止后一次；throttle 每 delay 最多一次；useDeferredValue 是并发渲染的滞后值，无固定延迟、不 abort 请求、不减少请求数 | Day 029 自测 Q1；补测 Q1 | 2026-12-04 | 基本掌握（12-03 补测 0.9） |
| 2026-12-03 | AbortController 与 AbortError | 首测没答 signal 怎么传、AbortError 是什么；success 守卫原因 | signal 传 fetch/axios；abort 后 Promise 以 AbortError（DOMException，name 为 AbortError）拒绝；success 分支也要守卫——Promise 已 resolve 时 abort 无法再让它 reject；ignore flag 只防写状态 | Day 029 自测 Q2；补测 Q2 | 2026-12-04 | 已纠正（12-03 补测 1.0） |
| 2026-12-03 | Effect 内同步 setState / 派生状态 | 029 初版在 Effect 里同步 setState idle；lint 报 set-state-in-effect，Compiler 跳过优化 | idle / loading 可由输入与请求键在 render 时派生；Effect 只同步外部系统并异步写结果；请求键 = query + attempt + simulateError，键不匹配即 loading | Day 029 lint + 重构 | 2026-12-04 | 已纠正（12-03，用户复述 0.85） |
| 2026-12-03 | render 纯度 | 030 A2 只答 render 可中断，未答为什么必须纯 | render 可能重复执行、被中断 / 丢弃，StrictMode 开发双调用；纯函数保证同输入同输出、可安全重放；副作用放事件 / Effect | Day 030 A2.1 | 2026-12-04 | 待复习 |
| 2026-12-03 | 判别联合 + never 机制 | 030 A3 只答「编译期间发现」 | 成员用字面量 status 互斥，数据随状态携带，非法组合无法构造；default 里 `const exhaustive: never = state` 赋值检查，新增状态未处理则编译失败 | Day 030 A3.3 | 2026-12-04 | 复述不完整（026 已补测） |
| 2026-12-03 | 嵌套不可变更新（复发） | 030 A4 写成 `{...a, b: {...c, d: 'd'}}`，展开错对象且缺层级 | 每层展开原对象：`{ ...prev, profile: { ...prev.profile, address: { ...prev.profile.address, city } } }` | Day 030 A4.2 | 2026-12-04 | 复发（013 已纠正） |
| 2026-12-03 | ref.current 不是依赖 | 030 B1 答「ref 引用稳定」 | React 不追踪 ref.current 的读写；改它不调度 render，Effect 无法感知变化；ref 对象稳定不是原因 | Day 030 B1.1 | 2026-12-04 | 复发（019/020 已讲） |
| 2026-12-03 | React 19 ref callback cleanup | 030 B3 答「自动返回 null」 | ref callback 可返回 cleanup；返回后卸载时调用 cleanup，不再用 null 调用 callback；StrictMode 仍是 setup → cleanup → setup；未返回 cleanup 时才以 null 调用 | Day 030 B3.2 | 2026-12-04 | 复发（019 已修正） |
| 2026-12-03 | lazy 命名导出（复发） | 030 C3 写成 `const Named = () => import(...).then(...)`，缺 `lazy()` | `const Named = lazy(() => import('./page').then(mod => ({ default: mod.Named })))` | Day 030 C3.2 | 2026-12-04 | 复发（023 已讲） |
| 2026-12-03 | Tabs 可访问性 | 只答 tabindex 0 是当前、Tab 键到下一个 tab | roving tabindex（当前 0，其余 -1）；ArrowLeft/Right + Home/End；Tab 移出 tablist；role=tablist/tab/tabpanel、aria-selected/controls/labelledby；焦点管理 | Day 030 C1.3 | 2026-12-04 | 待复习 |
| 2026-12-03 | 代码挑错：竞态与错误处理 | C3 只找到 state 机 / 派生 / 依赖 3 处，漏最关键的两类 | 缺 AbortController + cleanup → 竞态 / 过期结果；缺 response.ok 与 catch → 错误未处理、loading 卡死；另缺 debounce、loading 派生 | Day 030 C3.3 | 2026-12-04 | 待复习 |
| 2026-12-03 | 条件调用报错机制 | 030 B2 说成「第 n 个 hook 对应到第 n+1 个 fiber」 | hook 状态按调用顺序存在组件 fiber 的 memoizedState 链表节点上；条件调用让第 N 个 hook 读写到别的节点，数量 / 顺序不匹配 → Rendered fewer/more hooks | Day 030 B2.1 | 2026-12-04 | 待复习 |
| 2026-12-03 | Vue 插槽 / Mixin / composable 映射 | C1 只答 children | 默认插槽 ↔ children；具名 ↔ ReactNode prop；作用域 ↔ render props；Mixin ↔ HOC/Hook；composable ↔ Hook | Day 030 C1.2 | 2026-12-04 | 待复习 |
| 2026-12-03 | Profiler 流程 / Compiler 边界 | 030 C3.4 未作答 | Profiler：录制交互 → commit 火焰图 → actualDuration vs baseDuration → 定位重渲染 → 修复 → 重录；Compiler 自动 memo，仍需手写：第三方边界、外部可变数据、极端性能、编译器 bailout / 未启用 | Day 030 C3.4 | 2026-12-04 | 未作答 |
| 2026-12-12 | Zustand persist 旧数据迁移 | 以为裸数组会走 `migrate`；第一版改了 storage key 就直接忽略旧数据 | persist 只在 `version` 是数字且不等于当前版本时调用 `migrate`；裸数组 `version` 为 `undefined` → 走 `merge(undefined)` → 回退 seed。需在 storage 适配层归一化为 `{ state: { tasks }, version: 0 }`；`merge` 再做字段级校验并保留 actions | Day 047 代码 review + 自测 Q3/Q4 | 2026-12-13 | 已复测（12-12，R1 1.0） |
| 2026-12-12 | selector 粒度与 memo | 只加 per-item selector 就以为列表项能独占更新 | selector 挡 store 通知；父级重渲染仍会带走子组件。`TaskItem` 需要 `memo` + 稳定 props（只传 `taskId`）+ 按 id selector，两者缺一不可 | Day 047 代码 review + 自测 Q2 | 2026-12-13 | 已纠正（代码 + 日志验收） |
| 2026-12-12 | 大列表 selector 成本 | 未答出 `s.tasks.find(...)` 的成本 | 每个订阅者每次通知跑一次 `find`，n 个 item 总量 O(n²)；归一化 `Record<id, Task>`，selector 改为 `s.byId[id]`，降到 O(1) | Day 047 自测 Q5 / 定向复测 R2 | 2026-12-15 | 已复测（12-12，R2 1.0） |
| 2026-12-12 | filter 的生命周期判据 | 用弹窗/notice 泛例，未落到 `filter` | `filter` 随 `TaskBoard` 挂载/卸载，离开即重置，只被工具栏和列表局部读取；放进 store 会跨页面存活，且每次输入通知所有订阅者 | Day 047 自测 Q1 | 2026-12-13 | 待复习 |
| 2026-12-12 | Context 与 Zustand 的边界 | 只答「Context 局部、Zustand 全局」 | 本质是订阅/渲染粒度：Context value 变 → 所有消费者重渲染，无 selector；Zustand 通知全量，但 selector 切片 + `Object.is` 比较；两者都可局部/全局，按更新频率与粒度选 | Day 048 自测 Q3 / R1 | 2026-12-13 | 已复测（12-12，R1 1.0），待间隔复习 |
| 2026-12-12 | Jotai / XState 的适用边界 | 只答 XState 层级/并行，漏 Jotai 与「不该用」 | Jotai：atom 级订阅 + 依赖图 + Suspense 异步；XState：状态图 + guard + invoke + 层级/并行/历史/可视化；简单开关、小应用、团队不熟不用 | Day 048 自测 Q4 / R2 | 2026-12-15 | 已复测（12-12，R2 1.0），需独立复述 |
| 2026-12-12 | 迁移风险与防范 | 给出两个风险，没给两条防范 | 最大风险是迁移期双写/两个真相源；防范：按 domain 增量迁移 + 截止日期；单一写入方、旧层只读、迁完删除 Context；测试/适配层守住数据格式 | Day 048 自测 Q5 / R3 | 2026-12-15 | 已复测（12-12，R3 1.0），需独立复述 |

| 2026-12-04 | commit 可中断性 / passive 时机 | 030 B 卷答「passive 可中断」 | commit 全程不可中断；`useEffect` 在 commit 后由 Scheduler 调度、通常绘制后执行；`useLayoutEffect` 在 layout 阶段、绘制前 | Day 030 B 卷 A1.2 | 2026-12-05 | Claude 代答，待自测 |
| 2026-12-04 | StrictMode 双调用的目的 | 只答「放大副作用」 | ① 暴露不纯 render；② 检查 Effect cleanup 是否完整；③ 为可复用状态（隐藏/显示、卸载重挂载）做准备 | Day 030 B 卷 A1.3 | 2026-12-05 | Claude 代答，待自测 |
| 2026-12-04 | cleanup 执行时机 | 只答「挂载/重新 setup 前」 | 依赖变化导致 Effect 重跑前先 cleanup 旧 Effect；组件卸载时 cleanup；StrictMode 挂载 setup → cleanup → setup | Day 030 B 卷 B1.2 | 2026-12-05 | Claude 代答，待自测 |
| 2026-12-04 | 条件调用 Hook 的错位 | 说成「第 n 个 hook 对应第 n+1 个 fiber」 | 同一 fiber 的 memoizedState 链表按调用顺序存 hook 节点；第 n 次调用取第 n 个节点，条件调用导致节点错位或数量不匹配，报 Rendered fewer/more hooks | Day 030 B 卷 B2.1 | 2026-12-05 | 待复习（12-04 B 卷仍错） |
| 2026-12-04 | useDeferredValue vs debounce | 只答「提升渲染性能」 | deferred 是并发调度：无固定延迟、可跳过中间值、只影响渲染优先级；debounce 是定时器：停止输入 delay 后执行；deferred 不发起/取消请求，不能替代 AbortController | Day 030 B 卷 B2.2 | 2026-12-07 | Claude 代答，待自测 |
| 2026-12-04 | fetch 错误处理 | TodoPanel 两次漏 response.ok / catch / AbortError | fetch 对 4xx/5xx 仍 resolve，需要 response.ok；网络/JSON 错误要 catch 并写 error 态；finally 复位 loading；AbortError 忽略；cleanup abort | Day 030 B 卷 C3.3；030A 练习 | 2026-12-11 | 待复习（12-04） |
| 2026-12-04 | useImperativeHandle deps | 只答「是依赖数组」 | 省略 deps 每次 render 重建（不 stale，但 identity 变）；[] 只建一次，读 state 会 stale；[count] 随 count 重建；createHandle 读到的响应式值都要写进 deps | Day 030 B 卷 B3.3 | 2026-12-07 | Claude 代答，待自测 |
| 2026-12-04 | 多态组件内部断言隔离 | 未答 | 公共签名用泛型 C + Omit 组合 props；内部把 as 断言为 ElementType，只留一处并注释；ref 用 { ref?: ComponentPropsWithRef<C>['ref'] }；type tests 锁 API | Day 030 C2.2 | 2026-12-07 | Claude 代答，待自测 |
| 2026-12-11 | persist 异步水合（044 复测） | 只答「先默认后翻转、闪烁」；漏 hasHydrated 与水合前写回守卫 | 异步 storage 首帧读初始值，水合完成后翻转；用 hasHydrated / onFinishHydration 门控占位渲染；水合完成前不要写回默认值，否则覆盖持久化数据 | Day 044 复习，Day 045 热身 Q2 | 待定（044 队列 12-11/12-13/12-17/12-25） | 部分掌握（12-11，0.5） |
| 2026-12-11 | 连续 dispatch 的 render / reducer 次数（016 复测） | 答成 render 2 次；reducer 4 次正确 | 同一事件内两次 dispatch 自动批处理 → render 1 次；StrictMode 下每个更新双调用 reducer → 2×2=4 次；分属两个事件才 render 2 次 | Day 016 复习，Day 045 热身 Q3 | 待定（030 队列 12-05 已过；016 队列） | 部分掌握（12-11，0.6） |
| 2026-12-11 | 已提交关键词 vs 输入草稿（043 复测） | 把理由说成「关键词变了要重新渲染」 | 输入是草稿、逐键变化；已提交关键词是提交时刻的意图快照，只在提交/导航时变；分享/刷新需要权威移到 URL search params | Day 043 复习，Day 046 热身 Q2 | 待定（043 队列顺延） | 部分掌握（12-11，0.5） |
| 2026-12-11 | 编辑草稿的两种坏结局（018 复测） | 只答污染数据与额外重渲染 | 草稿属于编辑器生命周期；直接绑定会提前提交、取消无法回滚、半成品全局可见、异步保存覆盖新输入 | Day 018 复习，Day 046 热身 Q3 | 待定（018 队列顺延） | 部分掌握（12-11，0.7） |

## 高频错误清单

### 状态与渲染

| 错误 | 正确理解 | 状态 |
|---|---|---|
| index key 重排 | 按位置复用同一 DOM/state，不是跳过更新 | 已掌握（11-24） |
| 三次 updater | 0→1→2→3；初始 0 不算一次更新 | 已掌握（11-24） |
| 非受控输入 | 值由 DOM 管；重渲染保留，卸载重挂载才重置 | 已纠正（11-23） |
| 嵌套更新 | 每层都要 `key: { ...obj.key }` | 已纠正（12-04 B 卷 A4） |
| render 纯度 | 可重复 / 可中断 / 丢弃 + StrictMode 双调用；必须同输入同输出 | 已补（12-04 B 卷 A1）；12-05 复查 |
| 批处理范围 | React 17 只在 React 事件里批；18+ 扩到异步/原生 | 已复述（11-24） |
| flushSync 次数 | 按 flush 批次，不是 setState 数量 | 已复述（11-24） |
| 受控只写 value | 只读 + 开发警告；undefined 触发切换警告 | 已复述（11-25） |
| 文件输入 | 只能非受控；value 只读，用 files/FormData | 已复述（11-25） |
| v-model .lazy | onBlur / change 时机；React 无修饰符 | 已复述（11-25） |
| Context 内联 value | 每次 render 新对象 → 所有消费者重渲染 | 已掌握（11-25） |
| memo 挡 context | 不能；context 是独立订阅 | 已掌握（11-25） |
| state/dispatch 拆分 | dispatch 稳定，只 dispatch 的组件不重渲染 | 已掌握（11-25） |
| 状态分区判据 | 共享范围 / 所有权优先；频率是次要因素 | 待复习（11-26） |
| 不订阅 Context ≠ 不重渲染 | 父级重渲染带动子树；跳过需稳定元素 / memo | 待复习（11-26） |
| 编辑草稿 | 本地副本；保存提交、取消丢弃；直接绑定会提前提交、无法回滚、半成品可见 | 部分掌握（12-11 复测 0.7） |
| Pinia actions | ≈ 事件处理 + dispatch；异步不进 reducer | 待复习（11-26） |
| render 读 ref | 不纯；展示走 state 快照 | 已修正（11-27） |
| useRef 参数 | 每次 render 求值；惰性初始化用 useState | 待复习（11-28） |
| 媒体状态同步 | 事件驱动；play() Promise 可能 reject | 已修正（11-27） |
| 内联依赖 | 每次 render 新引用 → Effect 每次执行；移进 Effect / useMemo | 待复习（11-28） |
| 订阅漏 [] | 每次 render 重新订阅；[] + cleanup | 已修正（11-27） |
| 同事件两次 dispatch | 批处理 → render 1 次；StrictMode 每个更新双调用 → reducer 4 次 | 部分掌握（12-11） |

### Hooks 与 Effect

| 错误 | 正确理解 | 状态 |
|---|---|---|
| 直接调用组件函数 | Hooks 挂到父 fiber，顺序错乱；必须 `<Header />` | 已掌握（11-23） |
| 条件挂载 vs 提前 return | 挂载/卸载 vs 保持挂载；state 与 Effect 行为不同 | 部分掌握（11-24） |
| reducer 内的随机/时间戳 | 不纯；id/时间戳在事件处理生成，action 携带 | 已修正（11-25） |
| never 的职责 | 只做编译期穷尽检查；消灭不可能状态靠互斥联合成员 | 已复述（11-25） |
| useEffectEvent identity | 不稳定，每次 render 都变；不能进依赖；只能在 Effect / Effect Event 内调用 | 已纠正（11-28） |
| Effect 准入 | 先问「显示 vs 交互」；派生 render、重置 key、交互事件、外部 store 用 useSyncExternalStore | 待复习（11-28） |
| 内联依赖解法 | 移进 Effect / useMemo / useCallback / useEffectEvent；不是 useRef | 部分纠正（11-28） |
| 自定义 Hook 规则 | use 前缀、顶层调用、Hook 可调 Hook；条件调用破坏 fiber hook 链表顺序 | 部分掌握（11-29） |
| Hook 返回 object | 解构原始值；useMemo 仅必要时；useCallback 不解决对象 | 已纠正（11-29） |
| debounce vs throttle vs deferred | 停止后一次 vs 固定频率 vs 并发调度；deferred 不碰网络 | 已纠正（12-03 029 补测） |
| Effect 内同步 setState | idle / loading 可由输入与请求键派生；Effect 只写外部结果 | 已纠正（12-03） |
| ref.current 不是依赖 | 改 ref 不调度 render；引用稳定不是原因 | 已纠正（12-04 B 卷 B1） |
| ref callback cleanup | 返回 cleanup 后卸载调用它，不用 null 再调 | 已纠正（12-04 B 卷 B3） |
| 条件调用机制 | hook 节点按顺序存在 fiber.memoizedState 链表；错位 / 数量不匹配 | 仍错（12-04 B 卷）；12-05 复查 |
| useFetch vs Query | 玩具 vs 生产数据层：缓存 / 去重 / 重试 / SSR | 部分掌握（11-29） |
| useEffect 一定在绘制后执行 | 交互（离散事件）触发的更新可能绘制前同步执行；useLayoutEffect 才保证绘制前且阻塞绘制 | 待补（12-08） |

### 组件模式

| 错误 | 正确理解 | 状态 |
|---|---|---|
| HOC 在 render 内创建 | 每次新类型 → 子树卸载重挂载；模块顶层创建 | 已修正（11-30） |
| 同元素引用 bailout 挡 Context | 挡不住；消费者按 value 独立调度 | 部分纠正（11-30） |
| 受控切换警告范围 | 仅原生表单控件；自定义组件静默切换 | 部分纠正（11-30） |
| render props vs Hook | Hook 逻辑复用、状态私有；render props 把渲染权交给调用方；作用域插槽 ↔ render props | 补测通过（11-30） |
| HOC 只有嵌套地狱 | 还有 props 冲突 / ref / 静态属性 / render 内创建；横切包裹仍适用 | 部分纠正（11-30） |
| headless = 无样式 | 状态 + 交互 + a11y；hook / 无样式 compound 两形态；VueUse + Reka UI | 部分掌握（11-30） |
| Tabs a11y | roving tabindex + 方向键 + roles / aria + 焦点管理 | 不纳入复习（12-04 用户要求） |
| Vue 插槽 / Mixin 映射 | 默认 / 具名 / 作用域插槽 ↔ children / ReactNode / render props；Mixin ↔ HOC/Hook | 待复习（12-03） |

### 错误与加载

| 错误 | 正确理解 | 状态 |
|---|---|---|
| Error Boundary 捕获范围 | render / 生命周期 / 构造函数；不含事件 / 异步 / SSR / 自身 | 已纠正（11-29） |
| 边界重置 | reset 清错误；key 重挂载；resetKeys 触发 reset | 部分掌握（11-29） |
| lazy | 顶层声明；命名导出需 `lazy()` 包裹；失败由边界兜 | 已纠正（12-04 热身） |
| lazy chunk 失败靠 reset/换边界 key 恢复 | rejection 缓存在 lazy 组件自身 payload；需整页刷新 / 重试包装 import / 新建 lazy 实例 | 部分掌握（12-08，12-10 复习） |

### 并发与 React 19

| 错误 | 正确理解 | 状态 |
|---|---|---|
| RSC 无水合 | Server Component 不 hydrate；Client Component 照常 hydrate | 已掌握（11-24） |
| StrictMode 生产也双调用 | 生产不双调用，只有开发双调用 | 已掌握（11-23） |
| useFormStatus 可读同组件渲染的 form | 读最近祖先 form 的 context，须在子组件调用；父组件用 useActionState 的 isPending | 部分掌握（12-08，12-10 复习） |

### 生态与工程化

**057 补测已纠正**。对象级 refine 用 `path: ['confirmPassword']` 归属密码一致性错误。密码强度组件用 `useWatch({ name: 'password' })`。

**054 补测已纠正**。回滚时使用提交时的完整 query key 和旧页快照。最后一页越界以成功提交后重新验证得到的服务端总数为准，再用 replace 修改 URL 页码。

**055 补测已纠正**。从已有页面导航时通过 `useNavigation()` 读取等待状态，行内提交通过 `fetcher.state` 读取等待状态。详情资源缺失时抛出带 404 状态的 `Response`。

| 错误 | 正确理解 | 状态 |
|---|---|---|
| Vite 预构建归 Oxc | 预构建归 Rolldown；Oxc 管单文件解析/转换/压缩 | 已掌握（11-23） |
| 把 useMemo 当 computed | 便宜计算直接算；useMemo 只在贵或引用稳定时用 | 已修正（11-23） |
| 「已提交关键词」由输入框字符派生 | 提交快照与草稿是两个独立状态；要分享/刷新保留时权威移到 URL | 部分掌握（12-11 复测 0.5） |
| 服务端列表可复制进 useState | 两份权威；失去缓存/失效/去重/竞态处理；只复制明确的编辑草稿 | 已纠正（12-08 讲评） |
| persist 异步水合 | 首帧默认值 → 水合后翻转；hasHydrated 门控 + 水合前不写回 | 部分掌握（12-11） |
| 预取 API 演进只答出 queryClient.query | 5.108：`query` 取代 `fetchQuery`；`query({ staleTime: 'static' })` 取代 `ensureQueryData`；`prefetchQuery` deprecated，等价 `query(...).catch(noop)`；关键预取要 await 并处理错误 | 待补（12-14） |
| SSR 水合漏 HydrationBoundary / 序列化 | 服务端每请求 client → query 预取 → dehydrate → 客户端新 client + HydrationBoundary；默认只带 successful query；staleTime > 0；状态需可安全序列化 | 部分掌握（12-14） |
| SWR 只适合 Next.js | 两者都实现 stale-while-revalidate、去重、聚焦/重连；Query 是完整缓存 + mutation 工具链，SWR 更轻量；Query 同样可用于 Next.js | 待补（12-14） |
| 数据层重试只记住 network / http | 错误分 abort / timeout / network / http / business / parse / contract；timeout 可重试；5xx 的 http 可重试，4xx 的 http 与 business 不重试；4xx 是客户端错误重试无意义，mutation 非幂等默认不重试；retry predicate 在 Query 层 | 已补测（12-16） |
| DTO 校验放在 HTTP client 层 | 运行时校验放在 API 模块边界（tasks.ts）；client 是通用传输不知道 DTO；`as TaskDto` 只是编译期断言；坏数据抛 `ApiError('contract')` | 已补测（12-16） |
| AbortSignal 超时与取消区分不完整 | `AbortSignal.any([userSignal, timeoutSignal])`；先判断 `timeoutSignal.aborted` → timeout；用户取消 / AbortError → abort；只 `setTimeout` 不会中断请求 | 部分掌握（12-16） |
| Query signal 路径与取消 UI 未答 | `useQuery` → `queryFn({ signal })` → API → client → fetch；signal 在查询过期 / inactive / `cancelQueries` 时 abort；retry 在 Query 层；取消时 UI 静默，不显示错误 | 已补测（12-16，需间隔复测） |
| 订阅型 useEffect 漏依赖数组 | 不传依赖数组会在每次 render 后执行：创建 EventSource → setState → render → cleanup 关闭 → 重建，形成连接循环；应传 `[queryClient]` 等稳定依赖，回调读最新 state 用 `useEffectEvent` | 已修正（12-17） |
| invalidateQueries 前缀写错无反应 | `invalidateQueries` 按 key 前缀逐项匹配；`all: ['task']`（单数）无法匹配 `['tasks', 'list']`；用统一 base key 派生 `all/list` | 已修正（12-18） |
| 实时数据理论未闭卷验证 | 用户要求跳过 053 自测；SSE/WebSocket 选型、重连 / Last-Event-ID、StrictMode / useEffectEvent 未复述 | 待复习（12-22，053 复习队列 12-23 起） |

### 底层原理

| 错误 | 正确理解 | 状态 |
|---|---|---|
| 浏览器绘制算 commit 子阶段 | 四子阶段：beforeMutation → mutation → layout → passive，绘制不在其中 | 已掌握（11-23） |

## 复习记录

| 日期 | 复习内容 | 结果 | 下一步 |
|---|---|---|---|
| 2026-11-16 | 001 到期项：StrictMode/render-commit、Effect cleanup/依赖比较 | Q3 基本正确；Q2 对 StrictMode 顺序理解错误 | 已写入错题，11-17 重测 |
| 2026-11-16 | 002 闭卷自测（快照、不可变、重渲染范围、render/commit） | 8.5/10；主要问题在批处理 render 次数与优化手段 | 已写入错题，11-17 重测 |
| 2026-11-17 | 002 到期项 + 错题重测（批处理/快照、StrictMode、不可变、重渲染范围） | 批处理与不可变已掌握；`console.log` 快照读取仍答错；StrictMode 与优化手段已纠正 | 快照项 11-19 再测 |
| 2026-11-17 | 003 闭卷自测（组件接口、事件回调、Context、挂载/卸载） | 6.5/10；Context value 引用与 Hooks 顺序是主要问题 | 已写入错题，11-18 重测 |
| 2026-11-18 | 001/003 到期项 + 错题重测（commit 子阶段、element、组件接口、Context） | commit/element/插槽已纠正；Context value 引用仍未答出；Hooks 顺序已掌握 | Context 11-20 再测 |
| 2026-11-18 | 004 闭卷自测（版本主线、Actions、Activity、Compiler、RSC） | 7/10；useOptimistic 与 RSC/SSR 水合是主要缺口 | 已写入错题，11-19 重测 |
| 2026-11-20 | 005 闭卷自测（Vite/TS/alias/sourcemap/DevTools）+ Context 到期复习 | 6/10；Rolldown、strict 家族、类型导入选项是主要缺口；Context value 已答对 | 已写入错题，11-21 重测 |
| 2026-11-20 | 006 热身 + 知识地图 + 三条因果链 + 任务 D | 热身 3.8/5；知识地图 002–005 完成（001 待补）；三条链修正后通过；任务 D React 侧仍有「所有持有 state 的组件」需改为「拥有者实例」 | 已写入错题；下次先补 001 + 闭卷自测 |
| 2026-11-20 | 006 验收复述 + 闭卷自测 | 复述通过；自测 3.6/5；Vue/React 粒度、useMemo/memo、Vite 工具分工、RSC 水合是缺口 | 已写入错题，11-21 重测 |
| 2026-11-22 | 007 闭卷自测（6 题，含 11-21 到期 Vite 分工） | 4.4/6；JSX 大小写、Fragment key、依赖预构建归属是缺口 | 已写入错题，11-23 重测 |
| 2026-11-22 | 008 闭卷自测（5 题） | 3.6/5；直接调用组件函数、children 优化是缺口；Q3 复述通过，Q5 需再测 | 已写入错题，11-23 重测 |
| 2026-11-22 | 009 闭卷自测（6 题） | 4.5/6；commit 子阶段、生产 StrictMode、快照时点、批处理算术是缺口；Q5 已复述 | 已写入错题，11-23 重测 |
| 2026-11-22 | 010 闭卷自测（5 题） | 4.5/5；index key 具体机制是缺口；事件系统已答对 | 已写入错题，11-23 重测 |
| 2026-11-22 | 011 项目自测（6 题） | 5.1/6；受控/非受控是缺口；useMemo 滥用已在 review 修正 | 已写入错题，11-23 重测 |
| 2026-11-23 | 012 周复盘：到期复习 + 周测验（6 题） | 到期 2.7/3；周测验 4.9/6；更新函数 1/4 复发、index key 表述不准、RSC 水合不完整 | 已写入错题，11-24 重测 |
| 2026-11-24 | 013 自测（5 题）+ 11-24 到期复习（3 题） | 013 3.4/5；到期 2.6/3；Q3 嵌套语法、Q4 队列、Q6 生命周期是缺口；补测 Q2/Q3/Q4 正确 | 已写入错题，11-25 重测 Q6/队列 |
| 2026-11-24 | 014 自测（5 题） | 3.9/5；批处理范围、flushSync 次数是缺口；复述后通过 | 已写入错题，11-25 重测 |
| 2026-11-25 | 015 自测（6 题） | 3.5/6；只写 value、控件细节、文件输入、.lazy 是缺口；补测通过 | 已写入错题，11-26 重测 |
| 2026-11-25 | 017 自测（6 题） | 5.6/6；Context 定位/重渲染/优化/memo/state-dispatch 全对；Vue provide/inject 对比需补 | 已写入错题，11-26 复习 |
| 2026-11-26 | 018 自测（6 题）+ 11-26 到期热身 | 自测 4.4/6；Q1 判据、Q4 重渲染机制、Q5 actions 映射、Q6 编辑草稿是缺口；热身 3.3/5（Q2 reducer 次数、Q1 Vue 对比仍不完整） | 已写入错题，11-27 重测 Q1/Q4/Q5/Q6；017 Q1 11-29 再测 |
| 2026-11-26 | 019 热身 + 检查点 + 前三个 demo review | 热身 3.8/5；检查点 state/ref/变量 4/4，useRef 求值时机 0.6；review 发现 render 读 ref、cleanup 未置 null | 已写入错题；019 暂停，下次先修 |
| 2026-11-27 | 019 收尾：热身 3.9/5、自测 5.1/6、代码 review | render 读 ref / cleanup 已修正；媒体状态改事件驱动；FancyInput 类型与 deps 修正 | 已写入错题；019 完成 |
| 2026-11-27 | 020 自测（6 题）+ 代码 review | 自测 5.3/6；Q1 漏内联依赖原因；CleanupLab 漏 [] 已修 | 已写入错题；020 完成 |
| 2026-11-28 | 021 自测（6 题）+ 补测（2 题） | 自测 4.2/6；Q4 identity 答反，Q1 场景不全；补测 2/2 通过 | 已写入错题；021 完成；Q1 场景清单 11-29 复习 |
| 2026-11-29 | 022 自测（6 题）+ 补测（3 题） | 自测 3.7/6；补测 2.5/3；规则机制、object 引用、debounce/deferred、Query/Vue 是缺口 | 已写入错题；022 完成；11-30 复习 |
| 2026-11-29 | 023 自测（核心 5 题）+ 补测（3 题） | 首测 3.5/5；补测 2.2/3；捕获范围已纠正；重置语义、Vue 对照仍弱 | 已写入错题；023 完成；11-30 复习 |
| 2026-11-30 | 024 热身（5 题）+ 自测（5 题）+ 补测（2 题） | 热身 3.65/5；自测 3.2/5；补测 1.7/2；持久化读写位置、版本 key、lazy chunk 重试是缺口；补测纠正版本 key 与 chunk 重试 | 已写入错题；024 完成；构建检查待回报 |
| 2026-11-30 | 025 热身（4 题）+ 自测（5 题）+ 补测（3 题） | 热身 3.6/5；自测 2.5/5（Q3 未答）；补测 2.2/3；HOC 创建位置、Effect 漏 []、Context 传播、headless 是缺口；补测纠正 render props/HOC/headless 要点 | 已写入错题；025 完成；运行时日志实验待回报 |
| 2026-12-01 | 026 热身（5 题）+ 自测（5 题）+ 补测（4 题） | 热身 3.95/5；自测 3.25/5；补测 3.45/3；泛型约束、多态 ref 形状、`never` 穷尽检查、Vue 对照是缺口；补测全部纠正 | 已写入错题；026 完成；typecheck/lint/build 通过 |
| 2026-12-02 | 027 热身（5 题）+ 自测（5 题）+ 补测（3 题） | 热身 4.4/5；自测 3.3/5；补测 2.85/3；bailout 清单、结构优化机制、Compiler/Vue 对应是缺口；补测全部纠正 | 已写入错题；027 完成；typecheck/lint/build 通过 |
| 2026-12-03 | 029 热身（4 题）+ 自测（5 题）+ 补测（2 题） | 热身 2.55/4；自测 3.65/5；补测 1.9/2；debounce/throttle/deferred 映射、AbortError 细节、never 赋值是缺口；补测纠正选型与取消 | 已写入错题；029 完成；typecheck/lint/build 通过 |
| 2026-12-03 | 030 阶段 1 闭卷测验（10 题） | 74.9/100（A 32.5/40，B 21.25/30，C 21.1/30）；未达 80；render 纯度、never、嵌套不可变、ref.current、ref cleanup、Tabs a11y、lazy、代码挑错、C3.4 是缺口 | 已写入错题；安排 030A 补强 + B 卷重测 |
| 2026-12-04 | 031 热身与同步过滤变体 | 互斥 props 的禁用字段用可选的 `?: never`。防抖 100 ms 可减少调用次数，执行中的同步 filter 仍会阻塞主线程。 | 已讲评。031 复习卡复查优先级与单次阻塞。 |
| 2026-12-04 | 032 闭卷自测第 2 题 | 只答出组件内用 `useTransition` 和 `isPending`。普通工具函数可以导入独立的 `startTransition` 标记更新。 | 已讲评。12-07 复查 API 选型。 |
| 2026-12-04 | 033 延迟值与过滤时机 | 初答过滤会等延迟值追上。JS 会先求值 Hook 的参数，所以应先延迟查询，再让 memo 列表使用延迟查询派生结果。 | 自测已纠正。12-11 复查。 |
| 2026-12-04 | 034 外部 store 写入与读取 | 初答由 listener 修改快照，初版 Hook 丢弃了快照返回值。应由 increment 发布新快照再通知，组件使用 useSyncExternalStore 返回的快照。 | 实验中已修正，自测通过。 |
| 2026-12-05 | 035 浮层定位与首次绘制 | 向下定位应使用 anchorRect.bottom 加可选间距。关闭后父组件保留坐标，复测首帧需刷新或重置初始位置。useEffect 可在交互触发时早于绘制运行。 | 已讲评。定位修正未复测，12-08 复习时序。 |
| 2026-12-05 | 036 Profiler 归因与 Transition | actualDuration 衡量 React 渲染，输入到绘制看浏览器 Performance 轨迹。Transition 改变调度，不保证减少渲染次数。 | 已讲评。12-06 与 12-12 复查。 |
| 2026-12-05 | 037 表单渐进增强 | 初答 useActionState 第三个参数加 RSC。JS 加载前提交需要框架支持的 Server Function，permalink 是可选导航地址。 | 已讲评，12-20 复查。 |
| 2026-12-05 | 038 乐观回滚与提交顺序 | 初答失败后通过 setState 恢复评论。保留确认列表时，Action 收尾会撤掉临时删除，错误提示单独维护。清除旧错误放在 Transition 外，可与点击的乐观反馈一起提交。 | 已讲评，12-08 与 12-20 复查。 |
| 2026-12-06 | 039 Suspense 持续 fallback | 初版在渲染时调用加载函数，每次重试新建 Promise。把请求移到点击回调，保存原 Promise 并传给读取组件。 | 实验中已修正。 |
| 2026-12-06 | 040 Activity 恢复时的 Effect | 初答依赖为 `[]` 的 Effect 不会重跑。Activity 隐藏时清理 Effect，恢复可见时再次 setup。 | 实验中已验证。 |
| 2026-12-06 | 041 Compiler 生成的缓存 | 初答 Compiler 会加上 `useMemo` 稳定固定数组引用。优化效果判断正确，构建产物使用编译器生成的缓存读写和依赖比较。 | 已讲评。 |
| 2026-12-06 | 042 评论发送期间编辑 | 发布成功时直接清空输入框，可能清掉请求期间新输入的文字。串行实验可在提交期间禁用输入。 | 代码 review 已指出，未核对修正。 |
| 2026-12-07 | 039–042 定向补课 | 已拒绝的 Promise 再次读取会重进错误边界。快照每次返回新对象可能造成更新循环。移除 memo 要验证订阅行为，编辑版本需能区分连续编辑。 | 已讲评，安排 1/3/7/15 天复查。 |
| 2026-12-08 | 043 热身 + 检查点 + 自测 | 热身 2.1/4（Q1 0.6、Q2 0、Q3 0.5、Q4 1）；检查点 3.4/5（「已提交关键词」误判为派生）；自测 2.6/3（Q2 0.8，漏 mutation/invalidate 与草稿迁移） | 已写入错题；043 完成；12-09/12-11/12-15/12-23 复习 |
| 2026-12-10 | 044 热身 + 检查点 + 自测 | 热身 3.25/4（Q1 0.7、Q2 0.6、Q3 0.95、Q4 1）；检查点 1.3/2（把 `get()` 当成闭包快照；selector 新对象机制不完整）；自测 2.1/3（Q1 未答双读一致性检查、Q3 hydration 时序不全） | 已写入错题；044 完成；12-11/12-13/12-17/12-25 复习 |
| 2026-12-11 | 045 热身：044 复测 + 016/017/029 到期 + 045 自测讲解 | 3.95/5（Q1 1.0、Q2 0.5、Q3 0.6、Q4 1.0、Q5 0.85）；persist 水合与 dispatch 次数是缺口 | 已写入错题；045 了解级完成；Redux/RTK 不进入复习队列 |
| 2026-12-11 | 046 热身：044 复测 + 043/018 到期 | 2.2/3（Q1 1.0、Q2 0.5、Q3 0.7）；已提交关键词理由、编辑草稿坏结局是缺口 | 已写入错题；046 了解级完成；Jotai/XState 不进入复习队列 |
| 2026-12-12 | 047 热身 + 自测（5 题）+ 定向复测（2 题） | 热身 1.85/3；自测 3.6/5；复测 2/2；persist merge 字段级校验、find O(n) 成本、filter 生命周期是缺口 | 已写入错题；047 完成；12-13/12-15/12-19/12-27 复习 |
| 2026-12-12 | 048 热身 + 检查点 + 自测（5 题）+ 定向复测（3 题） | 热身 2.3/3；检查点 2.5/3；自测 2.75/5；复测 3/3；Context/Zustand 边界、Jotai/XState、迁移防范是缺口 | 已写入错题；048 完成；12-13/12-15/12-19/12-27 复习 |
| 2026-12-13 | 049 热身 + 自测（5 题） | 热身 2.05/3；自测 3.9/5；S1 staleTime/gcTime 默认值答成 5s/3min（正确 0/5min），场景未答；S2 `isPending` 与数据到达时机混淆（C2 同点复发）；S3/S4/S5 正确 | 已写入错题；049 完成；12-14/12-16/12-20/12-28 复习 |
| 2026-12-14 | 050 热身 + 自测（5 题） | 热身 2.3/3；自测 3.4/5；S1 query 默认重试 3 答成 2；S2 未答「不写 onError 回滚」的失败后果；S3 mutate/mutateAsync 差异不完整；S5 maxPages 未答 | 已写入错题；050 完成；12-15/12-17/12-21/12-29 复习 |
