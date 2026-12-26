# React 学习进度

> 本文件是**唯一进度源**。每次学习结束后由 Claude 更新；未确认完成的内容不勾选。
>
> 标记说明：`[ ]` 未完成 · `[x]` 已完成 · 🔁 需复习 · ⏸ 暂停/跳过

## 当前状态

- **当前阶段**：阶段 3 · 生态与工程化
- **下次学习**：058 · 样式方案：CSS Modules/Tailwind/CSS-in-JS
- **下一个课时**：058 · 样式方案：CSS Modules/Tailwind/CSS-in-JS
- **进行中**：无
- **039–042 补课**：12-07 收尾，剩余实操移入复习队列。
- **已完成**：56 / 108
- **连续学习**：3 天（12-22 至 12-24；上次连续 27 天为 11-22 至 12-18）
- **状态管理策略**：主力 Zustand；Redux/RTK、Jotai/XState 了解级、不进入复习队列；服务端状态以 TanStack Query 为主。
- **开始日期**：2026-11-15
- **最近更新**：2026-12-24
- **计划周期**：18 周（每天约 2 小时，每周 6 天）

## 阶段进度

| 阶段 | 课时范围 | 完成 |
|---|---|---|
| 0 · 起跑 | 001–006 | 6 / 6 ✅ |
| 1 · React 核心 | 007–030 | 24 / 24 ✅ |
| 2 · 并发与新范式 | 031–042 | 12 / 12 ✅ |
| 3 · 生态与工程化 | 043–066 | 14 / 24 |
| 4 · Next.js 与 RSC | 067–078 | 0 / 12 |
| 5 · 底层原理 | 079–096 | 0 / 18 |
| 6 · 综合与输出 | 097–108 | 0 / 12 |

---

## 课时清单

### 阶段 0 · 起跑（第 1 周）

- [x] 001 · 诊断与环境搭建
- [x] 002 · Vue→React 心智模型 I：渲染与状态
- [x] 003 · Vue→React 心智模型 II：组件、组合与生命周期
- [x] 004 · React 19.3 全景与生态地图
- [x] 005 · 工程基线：Vite + TS + ESLint + DevTools
- [x] 006 · 阶段复盘与学习系统校准（2026-11-20 完成；闭卷自测 3.6/5）

### 阶段 1 · React 核心（第 2–5 周）

**第 2 周 · 组件与渲染**

- [x] 007 · JSX 深入与组件本质（2026-11-22 完成；自测 4.4/6）
- [x] 008 · Props、children 与组合（2026-11-22 完成；自测 3.6/5）
- [x] 009 · 渲染与提交：纯函数、StrictMode、快照（2026-11-22 完成；自测 4.5/6）
- [x] 010 · 条件渲染、列表、key 与事件（2026-11-22 完成；自测 4.5/5）
- [x] 011 · 项目 A：笔记卡片列表（2026-11-22 完成；项目自测 5.1/6）
- [x] 012 · 周复盘与自测（2026-11-23 完成；到期复习 2.7/3，周测验 4.9/6）

**第 3 周 · 状态与表单**

- [x] 013 · useState 深入与不可变更新（2026-11-24 完成；自测 3.4/5，补测后通过）
- [x] 014 · 批处理、更新函数、状态提升（2026-11-24 完成；自测 3.9/5）
- [x] 015 · 表单：受控/非受控与 v-model 对比（2026-11-25 完成；自测 3.5/6，补测通过）
- [x] 016 · useReducer 与状态机思维（2026-11-25 完成；自测 2.8/5，补测 2.3/3 通过）
- [x] 017 · Context 与 provide/inject（2026-11-25 完成；自测 5.6/6）
- [x] 018 · 项目 B（上）：任务管理面板（2026-11-26 完成；自测 4.4/6；typecheck/lint/build 通过）

**第 4 周 · Effect、Ref 与自定义 Hook**

- [x] 019 · useRef、DOM 与 useImperativeHandle（2026-11-27 完成；自测 5.1/6；typecheck/lint/build 通过）
- [x] 020 · useEffect 深入 I：依赖、清理、闭包、竞态（2026-11-27 完成；自测 5.3/6；typecheck/lint/build 通过）
- [x] 021 · useEffect 深入 II：你可能不需要 Effect、useEffectEvent（2026-11-28 完成；自测 4.2/6，补测 2/2 通过；构建检查待确认）
- [x] 022 · 自定义 Hook 设计与 VueUse 对比（2026-11-29 完成；自测 3.7/6，补测 2.5/3 通过；观察与构建检查待确认）
- [x] 023 · Error Boundary、Suspense、lazy（2026-11-29 完成；自测核心 3.5/5，补测 2.2/3 通过；重置语义待复习；观察与构建检查待确认）
- [x] 024 · 项目 B（下）+ 周复盘（2026-11-30 完成；热身 3.65/5，自测 3.2/5，补测 1.7/2 通过；typecheck/lint/build 通过）

**第 5 周 · 组件模式、性能与测试**

- [x] 025 · 组件模式：compound/render props/HOC/headless（2026-11-30 完成；热身 3.6/5，自测 2.5/5，补测 2.2/3 通过；typecheck/lint/build 通过）
- [x] 026 · 组件 API 设计与 TS 泛型/多态组件（2026-12-01 完成；热身 3.95/5，自测 3.25/5，补测 3.45/3 通过；typecheck/lint/build 通过）
- [x] 027 · 性能基础：memo/useMemo/useCallback/Profiler（2026-12-02 完成；热身 4.4/5，自测 3.3/5，补测 2.85/3 通过；typecheck/lint/build 通过）
- [x] 028 · 测试入门：Vitest + RTL（2026-12-03 完成；项目 A 5 条 + 项目 B 12 条测试全绿；typecheck/lint/build 通过；按用户要求测试内容不进入复习队列）
- [x] 029 · 项目 C：搜索、防抖、取消请求与测试（2026-12-03 完成；热身 2.55/4，自测 3.65/5，补测 1.9/2；typecheck/lint/build 通过；useUserSearch 由 Claude 按用户要求重构为请求键派生）

- [x] 030 · 阶段 1 复盘、闭卷测验与项目 review（2026-12-04 完成；A 卷 74.9，B 卷已答 58.5/70（83.6%），定向 8 题由 Claude 代答并确认直接过；a11y / 测试不纳入复习）

### 阶段 2 · 并发渲染与 React 19 新范式（第 6–7 周）

**第 6 周 · 并发渲染**

- [x] 031 · 并发渲染心智模型（2026-12-04 完成；时间线、闭卷自测和课末复述通过）
- [x] 032 · useTransition / startTransition（2026-12-04 完成；搜索与 Tab 对照通过，闭卷自测第 2 题经讲评）
- [x] 033 · useDeferredValue（2026-12-04 完成；大列表实验和闭卷自测通过）
- [x] 034 · useSyncExternalStore（2026-12-04 完成；迷你 store 与闭卷自测通过）
- [x] 035 · Effect 全家桶与并发下的副作用（2026-12-05 完成；浮层实验观察到闪烁，闭卷三题通过）
- [x] 036 · 实验：大列表与图表切换性能（2026-12-05 完成；依用户要求跳过重复实测，沿用列表录制，图表改做迁移题）

**第 7 周 · React 19 新范式**

- [x] 037 · Actions、useActionState、useFormStatus（2026-12-05 完成；昵称表单与闭卷自测，渐进增强经讲评）
- [x] 038 · useOptimistic 乐观更新（2026-12-05 完成；点赞实验、Profiler 观察与回滚讲评）
- [x] 039 · use() 与 Suspense 数据读取（2026-12-06，Promise 复用与加载、失败边界练习）
- [x] 040 · Activity、ViewTransition 与 19.3 新 API（2026-12-06，验证草稿、Effect 与切换动画）
- [x] 041 · React Compiler：原理、规则与迁移（2026-12-06，完成开启前后的渲染对照）
- [x] 042 · 项目 D：评论流 + 阶段 2 复盘（2026-12-06，提交、回滚与重试代码讲评）

### 阶段 3 · 生态与工程化（第 8–11 周）

**第 8 周 · 状态管理**

- [x] 043 · 状态分类与选型决策树（2026-12-08 完成；热身 2.1/4，自测 2.6/3；决策图与双场景迁移表由 Claude 起草、用户审阅确认）
- [x] 044 · Zustand 深入（2026-12-10 完成；热身 3.25/4，检查点 1.3/2，自测 2.1/3；typecheck/build 通过，lint 仅计数实验故意 ref 警告；UI 由 Claude 代补、用户验收通过）
- [x] 045 · Redux Toolkit 与 RTK Query 概览（2026-12-11 完成·了解级；热身 3.95/5；代码由 Claude 代写；typecheck/lint/build 通过；自测由 Claude 讲解；按用户要求 Redux/RTK 不进入复习队列）
- [x] 046 · Jotai、原子化状态与 XState 概览（2026-12-11 完成·了解级；mini-jotai 与 XState 对照由 Claude 代写；typecheck/lint/build 通过；自测由 Claude 讲解；不进入复习队列）
- [x] 047 · 项目 B 状态重构实战（2026-12-12 完成；热身 1.85/3，自测 3.6/5，定向复测 2/2；手动验收通过；typecheck/test/build 通过）
- [x] 048 · 周复盘：状态管理选型报告（2026-12-12 完成；自测 2.75/5，定向复测 3/3；报告由 Claude 起草、用户审阅确认）

**第 9 周 · 服务端状态与数据层**

- [x] 049 · TanStack Query I：缓存生命周期（2026-12-13 完成；热身 2.05/3，自测 3.9/5；typecheck/lint 通过；实验由用户确认完成）
- [x] 050 · TanStack Query II：Mutation、乐观更新、无限滚动（2026-12-14 完成；热身 2.3/3，自测 3.4/5；MutationLab / InfiniteLab 跑通；typecheck/lint/build 通过）
- [x] 051 · TanStack Query III：SSR、预取与 SWR 对比（2026-12-14 完成；热身 2.4/3，自测 3.8/5；依赖查询 / 预取 / SSR 水合实验通过；typecheck/lint/build 通过）
- [x] 052 · 数据层架构：API Client、DTO、错误与取消（2026-12-16 完成；热身 1.6/3，自测首测 2.4/5，补测 3/3 通过；代码由 Claude 代写；typecheck/lint/build 通过）
- [x] 053 · 实时数据：WebSocket/SSE 与缓存同步（2026-12-22 收尾；实验 12-18 确认；用户要求跳过闭卷自测；SSE 补丁 / invalidate / 重连校准 / 轮询兜底完成；typecheck/lint/build 通过）
- [x] 054 · 项目 E：Dashboard 数据层 + 周复盘（2026-12-22 用户确认结课；实验由 Codex 实现并验收；自测约 3/4，定向补测 2/2）

**第 10 周 · 路由、表单与样式**

- [x] 055 · React Router v7 数据路由（2026-12-22 完成；自测约 4/5，定向补测通过；实验由 Codex 实现并验收）
- [ ] 056 · TanStack Router 与类型安全路由
- [x] 057 · react-hook-form + zod（2026-12-24 确认结课；用户实现多步表单，浏览器验收通过；首测约 4/5，补测 2/2）
- [ ] 058 · 样式方案：CSS Modules/Tailwind/CSS-in-JS
- [ ] 059 · 组件库与设计系统：shadcn/Radix/cva
- [ ] 060 · 项目 F：Admin 应用启动 + 周复盘

**第 11 周 · 测试、TypeScript 与工程化**

- [ ] 061 · RTL 深入与 MSW
- [ ] 062 · Playwright E2E 与可访问性测试
- [ ] 063 · TypeScript 工程化
- [ ] 064 · 构建、部署与性能预算
- [ ] 065 · 错误监控与可观测性
- [ ] 066 · 项目 F：测试、CI、部署 + 阶段 3 复盘

### 阶段 4 · Next.js 与 RSC（第 12–13 周）

**第 12 周 · Next.js App Router**

- [ ] 067 · Next.js 16 概览与 Server/Client 边界
- [ ] 068 · 数据获取、缓存与 Streaming
- [ ] 069 · Server Actions、表单与安全
- [ ] 070 · 渲染策略：SSG/SSR/ISR/PPR/Edge
- [ ] 071 · 认证授权与 Middleware
- [ ] 072 · 项目 G：全栈笔记应用（上）

**第 13 周 · RSC 深入与框架选型**

- [ ] 073 · RSC 原理：Flight、序列化与边界
- [ ] 074 · RSC 心智模型与限制
- [ ] 075 · SSR 与水合
- [ ] 076 · 框架对比与选型
- [ ] 077 · 项目 G：全栈笔记应用（下）+ 部署
- [ ] 078 · 阶段 4 复盘与迁移报告

### 阶段 5 · 底层原理（第 14–16 周）

**第 14 周 · 手写 mini-React**

- [ ] 079 · React 原理总览与源码调试环境
- [ ] 080 · 手写 createElement / render / 更新
- [ ] 081 · 手写 Fiber 与可中断 workLoop
- [ ] 082 · Reconciliation、diff 与 commit
- [ ] 083 · 手写 Hooks（useState/useEffect）
- [ ] 084 · mini-React 完善 + 周复盘

**第 15 周 · Fiber、Commit 与调度**

- [ ] 085 · Fiber 数据结构与双缓冲
- [ ] 086 · Render 阶段源码：beginWork/completeWork
- [ ] 087 · Commit 阶段源码
- [ ] 088 · Scheduler 与时间切片
- [ ] 089 · Lane 模型与批处理
- [ ] 090 · 源码阅读实验 + 周复盘

**第 16 周 · Hooks、Suspense 与 React 19 源码**

- [ ] 091 · Hooks 源码：dispatcher、链表、updateQueue、eagerState
- [ ] 092 · Effect 源码与 useSyncExternalStore
- [ ] 093 · Context 与 Suspense 源码
- [ ] 094 · React 19 Actions/useOptimistic/use() 源码概览
- [ ] 095 · React Compiler 与 RSC/Flight 原理
- [ ] 096 · 阶段 5 复盘与原理闭卷测验

### 阶段 6 · 综合与输出（第 17–18 周）

**第 17 周 · Capstone**

- [ ] 097 · Capstone 立项：需求、架构、选型
- [ ] 098 · 数据层、鉴权与核心骨架
- [ ] 099 · 核心页面、表单与状态
- [ ] 100 · 实时、乐观更新与性能
- [ ] 101 · 测试、可访问性与错误监控
- [ ] 102 · 部署、性能审计与 review

**第 18 周 · 输出与固化**

- [ ] 103 · 代码 review 与重构
- [ ] 104 · Vue→React 迁移策略与团队落地
- [ ] 105 · 面试专题：高频题、原理追问、手写题
- [ ] 106 · 知识体系梳理与二轮复习
- [ ] 107 · 技术输出：文章或分享
- [ ] 108 · 结业复盘与进阶路线

---

## 复习队列

> 规则：每个课时结束后记录 3 个问题，按 1/3/7/15 天安排复习；复习结果记入状态。
> 例外：045 Redux/RTK 按用户要求不进入复习队列；主力 Zustand，服务端状态以 TanStack Query 为主。

| 复习日期 | 来源课时 | 复习问题 | 状态 |
|---|---|---|---|
| 2026-11-16 | 001 诊断 | useEffect 的 cleanup 在何时执行？依赖如何比较？ | 已完成（11-16） |
| 2026-11-16 | 001 学习 | StrictMode 在开发/生产的行为？render 与 commit 的区别？ | 已完成（11-16，Q2 部分纠正） |
| 2026-11-17 | 002 | 1) 三次 setN(n+1) vs setN(x=>x+1) 结果？2) setState 后为何读到旧值？3) 两次 setState render 几次？ | 已完成（11-17，快照读取待补） |
| 2026-11-18 | 001 诊断 | React commit 有哪些子阶段？useLayoutEffect/useEffect 分别何时执行？ | 已完成（11-18，子阶段补全） |
| 2026-11-18 | 001 学习 | memo 的浅比较与 bailout 条件？element 创建与组件函数执行的区别？ | 已完成（11-18，element 概念纠正） |
| 2026-11-18 | 003 | 1) emit/三种插槽/provide-inject 的 React 写法？2) `onClick={onSave("x")}` 错在哪？3) children 与具名插槽？ | 已完成（11-18） |
| 2026-11-19 | 002 | 1) React 用什么判断 state 变化？2) 为什么必须不可变？3) setList([...list]) 的隐患？ | 已完成（11-20，延迟；mutation 隐患仍需巩固） |
| 2026-11-19 | 004 | 1) 19.0/19.2/19.3 主线+代表 API？2) Actions 三件套分工？3) Activity hidden 的 state/Effect 行为？ | 已完成（11-20，延迟；Actions/RSC 待巩固） |
| 2026-11-20 | 003 | 1) 内联 Context value 为何导致额外重渲染？2) 与 provide/inject 的追踪差异？3) 两种减少重渲染的方法？ | 已完成（11-20，value 引用已答对） |
| 2026-11-21 | 004 | 1) RSC 与 SSR 的区别？2) Server Component 的限制？3) Compiler 后何时仍需手写 memo？ | 已完成（11-23，RSC 水合部分掌握） |
| 2026-11-21 | 005 | 1) Vite dev/build 差异与 Rolldown/Oxc 分工？2) paths vs alias？3) strict 关键子项？ | 已完成（11-23，Vite 分工答对） |
| 2026-11-21 | 006 | 1) Vue 的「细粒度」在哪一层？React 为什么只能组件级重渲染？2) 跳过子组件重渲染的三种手段？useMemo 为什么不算？3) RSC 与 SSR 的区别？Server Component 会 hydrate 吗？ | 已完成（11-22，007 热身/自测覆盖） |
| 2026-11-22 | 001 诊断 | Context value 变化时哪些组件重渲染？如何减少？ | 待复习（延迟至 11-26） |
| 2026-11-22 | 001 学习 | createRoot 相比 ReactDOM.render 的变化？为什么函数式更新更安全？ | 待复习（延迟至 11-26） |
| 2026-11-23 | 002 | 1) 父组件更新子组件默认重渲染吗？Vue 呢？2) 三种跳过手段？3) Vue 为何仍需 diff？ | 待复习（延迟至 11-24） |
| 2026-11-23 | 005 | 1) verbatimModuleSyntax/erasableSyntaxOnly？2) noUncheckedIndexedAccess 取舍？3) sourcemap hidden 用法？ | 待复习（延迟至 11-24） |
| 2026-11-23 | 006 | 1) Vue 的「细粒度」在哪一层？React 为什么只能组件级重渲染？2) 跳过子组件重渲染的三种手段？useMemo 为什么不算？3) RSC 与 SSR 的区别？Server Component 会 hydrate 吗？ | 已完成（11-23，粒度/跳过手段/RSC 覆盖） |
| 2026-11-23 | 007 | 1) `<div>` 和 `<Foo>` 编译后第一个参数差在哪？为什么必须大写？2) Fragment 短语法能加 key 吗？`<Fragment key>` 呢？3) `0 && <X />` 渲染什么？为什么？ | 已完成（11-23，Q1 0.9） |
| 2026-11-23 | 008 | 1) Vue 的具名插槽、作用域插槽在 React 里怎么写？2) 为什么不能直接调用组件函数？3) children 作为 prop 为什么可能减少重渲染？ | 已完成（11-23，Q2 0.9） |
| 2026-11-23 | 009 | 1) render/commit 各做什么？commit 四个子阶段？哪个可中断？2) 为什么 render 必须纯？StrictMode 下 render/commit/Effect 各几次（开发/生产）？3) 三次 `setN(n+1)` vs 三次 `setN(x=>x+1)` 的结果？为什么？ | 已完成（11-23，Q3 1.0/Q4 0.5，更新函数需重测） |
| 2026-11-23 | 010 | 1) 为什么 index 作为 key 在重排时会出问题？给一个具体场景。2) key 每次 render 都变会怎样？key 能通过 props 拿到吗？3) React 事件监听器挂在哪里？target vs currentTarget？stopPropagation vs preventDefault？ | 已完成（11-23，Q5 0.7，index key 需重测） |
| 2026-11-23 | 011 | 1) 为什么过滤结果要 render 时派生，而不是放 state？2) 受控 vs 非受控：只写 onChange 不写 value 会怎样？清除筛选时为什么必须受控？3) 列表 key 用什么？index 在过滤/重排时为什么出问题？ | 已完成（11-23，Q6 0.9） |
| 2026-11-24 | 003 | 1) 条件挂载 vs 提前 return 的生命周期差异？2) 为何 Hooks 不能条件调用？3) StrictMode 下 Modal 日志？ | 部分掌握（11-24，Hooks 对，生命周期差异需重测） |
| 2026-11-24 | 009 重测 | 三次 `setN(x=>x+1)` 从 0 开始的结果？更新队列怎么执行？初始 0 算不算一次更新？ | 已完成（11-24，补测正确） |
| 2026-11-24 | 010 重测 | index key 重排时 React 复用的是什么？为什么不是「跳过 DOM 更新」？ | 已完成（11-24，Q7 正确） |
| 2026-11-24 | 004 重测 | RSC 树里谁会被 hydrate？Server Component 和 Client Component 分别怎样？ | 已完成（11-24，Q8 正确） |
| 2026-11-25 | 004 | 1) 三层模型与使用顺序？2) 生态选型：状态/服务端状态/路由？3) 19.3 新能力（ViewTransition/Fragment refs/browser）？ | 未完成，顺延（后续热身分批） |
| 2026-11-25 | 007 | 1) `<div>` 和 `<Foo>` 编译后第一个参数差在哪？为什么必须大写？2) Fragment 短语法能加 key 吗？`<Fragment key>` 呢？3) `0 && <X />` 渲染什么？为什么？ | 未完成，顺延（后续热身分批） |
| 2026-11-25 | 008 | 1) Vue 的具名插槽、作用域插槽在 React 里怎么写？2) 为什么不能直接调用组件函数？3) children 作为 prop 为什么可能减少重渲染？ | 未完成，顺延（后续热身分批） |
| 2026-11-25 | 009 | 1) render/commit 各做什么？commit 四个子阶段？哪个可中断？2) 为什么 render 必须纯？StrictMode 下 render/commit/Effect 各几次（开发/生产）？3) 三次 `setN(n+1)` vs 三次 `setN(x=>x+1)` 的结果？为什么？ | 未完成，顺延（后续热身分批） |
| 2026-11-25 | 010 | 1) 为什么 index 作为 key 在重排时会出问题？给一个具体场景。2) key 每次 render 都变会怎样？key 能通过 props 拿到吗？3) React 事件监听器挂在哪里？target vs currentTarget？stopPropagation vs preventDefault？ | 未完成，顺延（后续热身分批） |
| 2026-11-25 | 011 | 1) 为什么过滤结果要 render 时派生，而不是放 state？2) 受控 vs 非受控：只写 onChange 不写 value 会怎样？清除筛选时为什么必须受控？3) 列表 key 用什么？index 在过滤/重排时为什么出问题？ | 未完成，顺延（后续热身分批） |
| 2026-11-25 | 003 重测 | 条件挂载 vs 提前 return 的生命周期差异？ | 未完成，顺延（11-26 未覆盖） |
| 2026-11-25 | 013 | 1) `useState(expensive())` vs `useState(() => expensive())` 执行次数？StrictMode 差异？2) 为什么直接改 state 不触发更新？Object.is 起什么作用？嵌套对象怎么写不可变更新？3) 三次 `setN(n+1)` vs 三次 `setN(x=>x+1)` 从 0 开始的结果？写出队列过程。 | 部分完成（11-26 热身 Q5 惰性初始化正确；其余顺延） |
| 2026-11-25 | 014 | 1) 自动批处理覆盖哪些场景？React 17 vs 18+ 的区别？2) flushSync 做什么？两次独立调用 render 几次？代价是什么？3) 两个兄弟组件共享状态时 state 放哪？提升太高有什么问题？ | 部分完成（11-26 热身 Q4 批处理/flushSync；其余顺延） |
| 2026-11-26 | 015 | 1) 受控 vs 非受控的区别？文件输入为什么必须非受控？2) 多字段 state 怎么组织？checkbox/radio/select/textarea 各注意什么？3) `v-model` 对应什么？`.trim`/`.number`/`.lazy` 怎么实现？错误对象为什么不进 state？ | 部分完成（11-26 热身 Q3 文件输入正确；只写 value 的警告未答出，顺延） |
| 2026-11-26 | 016 | 1) useState vs useReducer 怎么选？reducer 适合哪几类场景？2) reducer 为什么必须纯？StrictMode 双调用会暴露什么？连续两次 dispatch，render 几次、reducer 执行几次？3) 判别联合怎么消灭不可能状态？`never` 负责什么？非法转移在哪一层处理？ | 部分完成（11-26 热身 Q2 render 1 次正确；reducer 次数仍答错，顺延） |
| 2026-11-26 | 017 | 1) Context value 变化时哪些组件重渲染？内联 value 的问题？三种优化？2) React.memo 能阻止 context 更新吗？为什么？3) Context + useReducer 为什么拆 state/dispatch？Vue provide/inject 与 React Context 的差异？ | 部分完成（11-26 热身 Q1 Vue 对比仍不完整；11-29 未覆盖，顺延） |
| 2026-11-27 | 005 | 1) 环境变量加载 + strictImportMetaEnv？2) 五层基线/初始化 checklist？3) Profiler 如何定位重渲染？ | 未完成，顺延（11-27 未覆盖） |
| 2026-11-27 | 006 | 1) Vue 的「细粒度」在哪一层？React 为什么只能组件级重渲染？2) 跳过子组件重渲染的三种手段？useMemo 为什么不算？3) RSC 与 SSR 的区别？Server Component 会 hydrate 吗？ | 未完成，顺延（11-27 未覆盖） |
| 2026-11-27 | 013 | 1) `useState(expensive())` vs `useState(() => expensive())` 执行次数？StrictMode 差异？2) 为什么直接改 state 不触发更新？Object.is 起什么作用？嵌套对象怎么写不可变更新？3) 三次 `setN(n+1)` vs 三次 `setN(x=>x+1)` 从 0 开始的结果？写出队列过程。 | 未完成，顺延（11-27 未覆盖） |
| 2026-11-27 | 014 | 1) 自动批处理覆盖哪些场景？React 17 vs 18+ 的区别？2) flushSync 做什么？两次独立调用 render 几次？代价是什么？3) 两个兄弟组件共享状态时 state 放哪？提升太高有什么问题？ | 未完成，顺延（11-27 未覆盖） |
| 2026-11-28 | 015 | 1) 受控 vs 非受控的区别？文件输入为什么必须非受控？2) 多字段 state 怎么组织？checkbox/radio/select/textarea 各注意什么？3) `v-model` 对应什么？`.trim`/`.number`/`.lazy` 怎么实现？错误对象为什么不进 state？ | 部分完成（11-28 热身 Q4；多字段/修饰符顺延） |
| 2026-11-28 | 016 | 1) useState vs useReducer？什么时候该用 reducer？2) reducer 为什么必须纯？StrictMode 如何检查？3) 状态机思维：判别联合怎么消灭不可能状态？ | 未完成，顺延（11-28 未覆盖） |
| 2026-11-28 | 017 | 1) Context value 变化时哪些组件重渲染？内联 value 的问题？三种优化？2) React.memo 能阻止 context 更新吗？为什么？3) Context + useReducer 为什么拆 state/dispatch？Vue provide/inject 与 React Context 的差异？ | 部分完成（11-28 热身 Q5；memo/Provider 对比顺延） |
| 2026-11-29 | 007 | 1) `<div>` 和 `<Foo>` 编译后第一个参数差在哪？为什么必须大写？2) Fragment 短语法能加 key 吗？`<Fragment key>` 呢？3) `0 && <X />` 渲染什么？为什么？ | 未完成，顺延（11-29 未覆盖） |
| 2026-11-29 | 008 | 1) Vue 的具名插槽、作用域插槽在 React 里怎么写？2) 为什么不能直接调用组件函数？3) children 作为 prop 为什么可能减少重渲染？ | 未完成，顺延（11-29 未覆盖） |
| 2026-11-29 | 009 | 1) render/commit 各做什么？commit 四个子阶段？哪个可中断？2) 为什么 render 必须纯？StrictMode 下 render/commit/Effect 各几次（开发/生产）？3) 三次 `setN(n+1)` vs 三次 `setN(x=>x+1)` 的结果？为什么？ | 未完成，顺延（11-29 未覆盖） |
| 2026-11-29 | 010 | 1) 为什么 index 作为 key 在重排时会出问题？给一个具体场景。2) key 每次 render 都变会怎样？key 能通过 props 拿到吗？3) React 事件监听器挂在哪里？target vs currentTarget？stopPropagation vs preventDefault？ | 未完成，顺延（11-29 未覆盖） |
| 2026-11-29 | 011 | 1) 为什么过滤结果要 render 时派生，而不是放 state？2) 受控 vs 非受控：只写 onChange 不写 value 会怎样？清除筛选时为什么必须受控？3) 列表 key 用什么？index 在过滤/重排时为什么出问题？ | 未完成，顺延（11-29 未覆盖） |
| 2026-12-01 | 002 | 1) render/commit 各做什么？2) render 为何必须纯？3) StrictMode 双调用范围与 Effect 处理？ | 部分完成（12-02 热身 Q4 0.7；职责/子阶段对，纯度原因已补讲） |
| 2026-12-01 | 013 | 1) `useState(expensive())` vs `useState(() => expensive())` 执行次数？StrictMode 差异？2) 为什么直接改 state 不触发更新？Object.is 起什么作用？嵌套对象怎么写不可变更新？3) 三次 `setN(n+1)` vs 三次 `setN(x=>x+1)` 从 0 开始的结果？写出队列过程。 | 已完成（12-01 热身 Q3 1.0） |
| 2026-12-01 | 014 | 1) 自动批处理覆盖哪些场景？React 17 vs 18+ 的区别？2) flushSync 做什么？两次独立调用 render 几次？代价是什么？3) 两个兄弟组件共享状态时 state 放哪？提升太高有什么问题？ | 部分完成（12-01 热身 Q4 0.7；批处理场景与 flushSync 代价已讲评） |
| 2026-12-02 | 003 | 1) Vue 生命周期/指令/样式映射？2) 作用域插槽怎么实现？3) React 19 Context/ref-as-prop 新写法？ | 待复习 |
| 2026-12-02 | 015 | 1) 受控 vs 非受控的区别？文件输入为什么必须非受控？2) 多字段 state 怎么组织？checkbox/radio/select/textarea 各注意什么？3) `v-model` 对应什么？`.trim`/`.number`/`.lazy` 怎么实现？错误对象为什么不进 state？ | 待复习 |
| 2026-12-02 | 016 | 1) useState vs useReducer？什么时候该用 reducer？2) reducer 为什么必须纯？StrictMode 如何检查？3) 状态机思维：判别联合怎么消灭不可能状态？ | 已完成（12-03 热身 Q3 0.8；纯度与 dispatch 语义已讲评） |
| 2026-12-02 | 017 | 1) Context value 变化时哪些组件重渲染？内联 value 的问题？三种优化？2) React.memo 能阻止 context 更新吗？为什么？3) Context + useReducer 为什么拆 state/dispatch？Vue provide/inject 与 React Context 的差异？ | 待复习 |
| 2026-12-03 | 004 | 1) 19.0–19.3 各解决什么问题？2) Actions 与普通事件处理的区别？3) use() 的 Promise 缓存要求？ | 待复习 |
| 2026-12-05 | 005 | 1) 四条脚本的职责？2) project references / tsc -b？3) oxlint/ESLint/Biome 选型？ | 待复习 |
| 2026-12-05 | 006 | 1) Vue 的「细粒度」在哪一层？React 为什么只能组件级重渲染？2) 跳过子组件重渲染的三种手段？useMemo 为什么不算？3) RSC 与 SSR 的区别？Server Component 会 hydrate 吗？ | 待复习 |
| 2026-12-07 | 007 | 1) `<div>` 和 `<Foo>` 编译后第一个参数差在哪？为什么必须大写？2) Fragment 短语法能加 key 吗？`<Fragment key>` 呢？3) `0 && <X />` 渲染什么？为什么？ | 待复习 |
| 2026-12-07 | 008 | 1) Vue 的具名插槽、作用域插槽在 React 里怎么写？2) 为什么不能直接调用组件函数？3) children 作为 prop 为什么可能减少重渲染？ | 待复习 |
| 2026-12-07 | 009 | 1) render/commit 各做什么？commit 四个子阶段？哪个可中断？2) 为什么 render 必须纯？StrictMode 下 render/commit/Effect 各几次（开发/生产）？3) 三次 `setN(n+1)` vs 三次 `setN(x=>x+1)` 的结果？为什么？ | 待复习 |
| 2026-12-07 | 010 | 1) 为什么 index 作为 key 在重排时会出问题？给一个具体场景。2) key 每次 render 都变会怎样？key 能通过 props 拿到吗？3) React 事件监听器挂在哪里？target vs currentTarget？stopPropagation vs preventDefault？ | 待复习 |
| 2026-12-07 | 011 | 1) 为什么过滤结果要 render 时派生，而不是放 state？2) 受控 vs 非受控：只写 onChange 不写 value 会怎样？清除筛选时为什么必须受控？3) 列表 key 用什么？index 在过滤/重排时为什么出问题？ | 待复习 |
| 2026-12-09 | 013 | 1) `useState(expensive())` vs `useState(() => expensive())` 执行次数？StrictMode 差异？2) 为什么直接改 state 不触发更新？Object.is 起什么作用？嵌套对象怎么写不可变更新？3) 三次 `setN(n+1)` vs 三次 `setN(x=>x+1)` 从 0 开始的结果？写出队列过程。 | 顺延（12-09 热身未覆盖；并入后续批次） |
| 2026-12-09 | 014 | 1) 自动批处理覆盖哪些场景？React 17 vs 18+ 的区别？2) flushSync 做什么？两次独立调用 render 几次？代价是什么？3) 两个兄弟组件共享状态时 state 放哪？提升太高有什么问题？ | 部分完成（12-09 热身 Q4 flushSync 1.0；批处理/提升顺延） |
| 2026-12-10 | 015 | 1) 受控 vs 非受控的区别？文件输入为什么必须非受控？2) 多字段 state 怎么组织？checkbox/radio/select/textarea 各注意什么？3) `v-model` 对应什么？`.trim`/`.number`/`.lazy` 怎么实现？错误对象为什么不进 state？ | 待复习 |
| 2026-12-10 | 016 | 1) useState vs useReducer？什么时候该用 reducer？2) reducer 为什么必须纯？StrictMode 如何检查？3) 状态机思维：判别联合怎么消灭不可能状态？ | 待复习 |
| 2026-12-10 | 017 | 1) Context value 变化时哪些组件重渲染？内联 value 的问题？三种优化？2) React.memo 能阻止 context 更新吗？为什么？3) Context + useReducer 为什么拆 state/dispatch？Vue provide/inject 与 React Context 的差异？ | 部分完成（12-11 热身 Q2 1.0；Q1/Q3 顺延） |
| 2026-11-27 | 018 | 1) 任务数据 / 筛选条件 / 表单草稿 / 派生值各放哪里？判据是什么？为什么频率不是首要判据？2) 一次「前进」会重渲染哪些组件？TaskItem 没订阅 Context 为什么也重渲染？Composer 为什么不会？3) 编辑为什么用本地草稿？直接绑 task 的两种坏结局？ | 部分完成（11-27 热身：Q1 判据仍弱、Q2 正确；Q3 编辑草稿顺延） |
| 2026-11-29 | 018 | 1) 任务数据 / 筛选条件 / 表单草稿 / 派生值各放哪里？判据是什么？为什么频率不是首要判据？2) 一次「前进」会重渲染哪些组件？TaskItem 没订阅 Context 为什么也重渲染？Composer 为什么不会？3) 编辑为什么用本地草稿？直接绑 task 的两种坏结局？ | 未完成，顺延（11-29 未覆盖） |
| 2026-12-03 | 018 | 1) 任务数据 / 筛选条件 / 表单草稿 / 派生值各放哪里？判据是什么？为什么频率不是首要判据？2) 一次「前进」会重渲染哪些组件？TaskItem 没订阅 Context 为什么也重渲染？Composer 为什么不会？3) 编辑为什么用本地草稿？直接绑 task 的两种坏结局？ | 待复习 |
| 2026-12-11 | 018 | 1) 任务数据 / 筛选条件 / 表单草稿 / 派生值各放哪里？判据是什么？为什么频率不是首要判据？2) 一次「前进」会重渲染哪些组件？TaskItem 没订阅 Context 为什么也重渲染？Composer 为什么不会？3) 编辑为什么用本地草稿？直接绑 task 的两种坏结局？ | 部分完成（12-11 热身 Q3 0.7；Q1/Q2 顺延） |
| 2026-11-28 | 019 | 1) useRef vs useState：为什么改 ref.current 不触发渲染？useRef(expensive()) 与 useState(() => expensive()) 的求值差异？state/ref/普通变量各适合什么？2) DOM ref 何时赋值？render 为什么不能读写？ref callback cleanup 在 React 19 / StrictMode 下的行为？3) React 19 ref-as-prop 与 forwardRef；useImperativeHandle 的适用场景与依赖数组；Vue ref()/模板 ref/defineExpose 的对应？ | 部分完成（11-28 热身 Q3；其余顺延） |
| 2026-11-30 | 019 | 1) useRef vs useState：为什么改 ref.current 不触发渲染？useRef(expensive()) 与 useState(() => expensive()) 的求值差异？state/ref/普通变量各适合什么？2) DOM ref 何时赋值？render 为什么不能读写？ref callback cleanup 在 React 19 / StrictMode 下的行为？3) React 19 ref-as-prop 与 forwardRef；useImperativeHandle 的适用场景与依赖数组；Vue ref()/模板 ref/defineExpose 的对应？ | 已完成（11-30 热身 Q1 0.85；DOM ref 时机与 render 期间为 null 已答对） |
| 2026-12-04 | 019 | 1) useRef vs useState：为什么改 ref.current 不触发渲染？useRef(expensive()) 与 useState(() => expensive()) 的求值差异？state/ref/普通变量各适合什么？2) DOM ref 何时赋值？render 为什么不能读写？ref callback cleanup 在 React 19 / StrictMode 下的行为？3) React 19 ref-as-prop 与 forwardRef；useImperativeHandle 的适用场景与依赖数组；Vue ref()/模板 ref/defineExpose 的对应？ | 待复习 |
| 2026-12-12 | 019 | 1) useRef vs useState：为什么改 ref.current 不触发渲染？useRef(expensive()) 与 useState(() => expensive()) 的求值差异？state/ref/普通变量各适合什么？2) DOM ref 何时赋值？render 为什么不能读写？ref callback cleanup 在 React 19 / StrictMode 下的行为？3) React 19 ref-as-prop 与 forwardRef；useImperativeHandle 的适用场景与依赖数组；Vue ref()/模板 ref/defineExpose 的对应？ | 待复习 |
| 2026-11-28 | 020 | 1) useEffect 依赖比较规则：不传 / [] / [a,b]？内联对象/函数为什么每次执行？ref.current 为什么不算依赖？2) cleanup 时机？StrictMode 挂载 setup→cleanup→setup 的目的？闭包陷阱三种解法？3) 请求竞态怎么产生？ignore flag 与 AbortController 的区别？useEffect 与 useLayoutEffect 的选型？ | 部分完成（11-28 热身 Q1/Q2；闭包三解法/useLayoutEffect 顺延） |
| 2026-11-30 | 020 | 1) useEffect 依赖比较规则：不传 / [] / [a,b]？内联对象/函数为什么每次执行？ref.current 为什么不算依赖？2) cleanup 时机？StrictMode 挂载 setup→cleanup→setup 的目的？闭包陷阱三种解法？3) 请求竞态怎么产生？ignore flag 与 AbortController 的区别？useEffect 与 useLayoutEffect 的选型？ | 部分完成（11-30 热身 Q2 0.65；依赖规则与 StrictMode 目的正确，cleanup 时机漏答，顺延） |
| 2026-12-04 | 020 | 1) useEffect 依赖比较规则：不传 / [] / [a,b]？内联对象/函数为什么每次执行？ref.current 为什么不算依赖？2) cleanup 时机？StrictMode 挂载 setup→cleanup→setup 的目的？闭包陷阱三种解法？3) 请求竞态怎么产生？ignore flag 与 AbortController 的区别？useEffect 与 useLayoutEffect 的选型？ | 待复习 |
| 2026-12-12 | 020 | 1) useEffect 依赖比较规则：不传 / [] / [a,b]？内联对象/函数为什么每次执行？ref.current 为什么不算依赖？2) cleanup 时机？StrictMode 挂载 setup→cleanup→setup 的目的？闭包陷阱三种解法？3) 请求竞态怎么产生？ignore flag 与 AbortController 的区别？useEffect 与 useLayoutEffect 的选型？ | 待复习 |
| 2026-11-29 | 021 | 1) 「你可能不需要 Effect」的判据是什么？至少说 5 类坏 Effect 及替代方案；哪些 Effect 是合理的？2) useEffectEvent 与 useCallback / ref 最新值的区别？identity 稳定吗？为什么不能进依赖？只能在哪些地方调用？3) Vue computed / watch / watchEffect 与 React 的对应？为什么 Vue 没有 stale closure，而 React 有？ | 未完成，顺延（11-29 未覆盖） |
| 2026-12-01 | 021 | 1) 「你可能不需要 Effect」的判据是什么？至少说 5 类坏 Effect 及替代方案；哪些 Effect 是合理的？2) useEffectEvent 与 useCallback / ref 最新值的区别？identity 稳定吗？为什么不能进依赖？只能在哪些地方调用？3) Vue computed / watch / watchEffect 与 React 的对应？为什么 Vue 没有 stale closure，而 React 有？ | 已完成（12-01 热身 Q5 0.8；useEffectEvent 调用位置已补讲） |
| 2026-12-05 | 021 | 1) 「你可能不需要 Effect」的判据是什么？至少说 5 类坏 Effect 及替代方案；哪些 Effect 是合理的？2) useEffectEvent 与 useCallback / ref 最新值的区别？identity 稳定吗？为什么不能进依赖？只能在哪些地方调用？3) Vue computed / watch / watchEffect 与 React 的对应？为什么 Vue 没有 stale closure，而 React 有？ | 待复习 |
| 2026-12-13 | 021 | 1) 「你可能不需要 Effect」的判据是什么？至少说 5 类坏 Effect 及替代方案；哪些 Effect 是合理的？2) useEffectEvent 与 useCallback / ref 最新值的区别？identity 稳定吗？为什么不能进依赖？只能在哪些地方调用？3) Vue computed / watch / watchEffect 与 React 的对应？为什么 Vue 没有 stale closure，而 React 有？ | 未覆盖，顺延（并入后续热身） |
| 2026-11-30 | 022 | 1) 自定义 Hook 的本质与三条规则？条件调用为什么报错（fiber hook 链表）？tuple / object 返回值怎么选？2) useDebouncedValue / useDebouncedCallback 的实现与坑？useDeferredValue 的区别？useEffectEvent 在 Hook 回调里何时可用 / 不可用？3) useLocalStorage / useFetch 的边界（SSR、异常、竞态、卸载、Abort）？为什么生产用 TanStack Query？Vue composable 与 React Hook 的本质差异？ | 已完成（11-30 热身 Q3 0.9；三条规则与链表错位正确） |
| 2026-12-02 | 022 | 1) 自定义 Hook 的本质与三条规则？条件调用为什么报错（fiber hook 链表）？tuple / object 返回值怎么选？2) useDebouncedValue / useDebouncedCallback 的实现与坑？useDeferredValue 的区别？useEffectEvent 在 Hook 回调里何时可用 / 不可用？3) useLocalStorage / useFetch 的边界（SSR、异常、竞态、卸载、Abort）？为什么生产用 TanStack Query？Vue composable 与 React Hook 的本质差异？ | 部分完成（12-03 热身 Q5 0.55；Hook 规则与 useDeferredValue 已纠正，12-06 再测） |
| 2026-12-06 | 022 | 1) 自定义 Hook 的本质与三条规则？条件调用为什么报错（fiber hook 链表）？tuple / object 返回值怎么选？2) useDebouncedValue / useDebouncedCallback 的实现与坑？useDeferredValue 的区别？useEffectEvent 在 Hook 回调里何时可用 / 不可用？3) useLocalStorage / useFetch 的边界（SSR、异常、竞态、卸载、Abort）？为什么生产用 TanStack Query？Vue composable 与 React Hook 的本质差异？ | 待复习 |
| 2026-12-14 | 022 | 1) 自定义 Hook 的本质与三条规则？条件调用为什么报错（fiber hook 链表）？tuple / object 返回值怎么选？2) useDebouncedValue / useDebouncedCallback 的实现与坑？useDeferredValue 的区别？useEffectEvent 在 Hook 回调里何时可用 / 不可用？3) useLocalStorage / useFetch 的边界（SSR、异常、竞态、卸载、Abort）？为什么生产用 TanStack Query？Vue composable 与 React Hook 的本质差异？ | 部分完成（12-14 热身 Q3 0.7；Q1/Q2 此前已覆盖） |
| 2026-11-30 | 023 | 1) Error Boundary 捕获哪些错误、不捕获哪四类？为什么函数组件不能做？getDerivedStateFromError / componentDidCatch 的分工？2) reset / key / resetKeys 的语义与取舍？retry 为什么可能立刻再报错？Suspense 与 Error Boundary 的分工？3) lazy 的原理、命名导出、加载失败处理？use(promise) 的缓存要求？Vue onErrorCaptured / defineAsyncComponent / Suspense 的对应？ | 部分完成（11-30 热身 Q4 重置语义仍混；自测 Q4 + 补测后 reset/key/chunk 重试通过；捕获范围完整表述顺延） |
| 2026-12-02 | 023 | 1) Error Boundary 捕获哪些错误、不捕获哪四类？为什么函数组件不能做？getDerivedStateFromError / componentDidCatch 的分工？2) reset / key / resetKeys 的语义与取舍？retry 为什么可能立刻再报错？Suspense 与 Error Boundary 的分工？3) lazy 的原理、命名导出、加载失败处理？use(promise) 的缓存要求？Vue onErrorCaptured / defineAsyncComponent / Suspense 的对应？ | 部分完成（12-03 热身 Q4 0.65；捕获范围与 resetKeys 已纠正，12-06 再测） |
| 2026-12-06 | 023 | 1) Error Boundary 捕获哪些错误、不捕获哪四类？为什么函数组件不能做？getDerivedStateFromError / componentDidCatch 的分工？2) reset / key / resetKeys 的语义与取舍？retry 为什么可能立刻再报错？Suspense 与 Error Boundary 的分工？3) lazy 的原理、命名导出、加载失败处理？use(promise) 的缓存要求？Vue onErrorCaptured / defineAsyncComponent / Suspense 的对应？ | 待复习 |
| 2026-12-14 | 023 | 1) Error Boundary 捕获哪些错误、不捕获哪四类？为什么函数组件不能做？getDerivedStateFromError / componentDidCatch 的分工？2) reset / key / resetKeys 的语义与取舍？retry 为什么可能立刻再报错？Suspense 与 Error Boundary 的分工？3) lazy 的原理、命名导出、加载失败处理？use(promise) 的缓存要求？Vue onErrorCaptured / defineAsyncComponent / Suspense 的对应？ | 未覆盖，顺延（并入后续热身） |
| 2026-12-01 | 024 | 1) 持久化为什么「读」放惰性初始化、「写」放 Effect？render 里读 localStorage 有什么问题？StrictMode 双写为什么通常无害？2) 坏数据校验三件套（try/catch、类型守卫、版本 key）各解决什么？版本 key 的「丢弃 vs 迁移」怎么选？为什么回退必须在数据层？3) `useAutoFocus` 为什么用 Effect 而不是 render？与 `autoFocus` 怎么选？`usePersistentReducer` 的复用边界？ | 已完成（12-02 热身 Q5 0.9） |
| 2026-12-03 | 024 | 1) 持久化为什么「读」放惰性初始化、「写」放 Effect？render 里读 localStorage 有什么问题？StrictMode 双写为什么通常无害？2) 坏数据校验三件套（try/catch、类型守卫、版本 key）各解决什么？版本 key 的「丢弃 vs 迁移」怎么选？为什么回退必须在数据层？3) `useAutoFocus` 为什么用 Effect 而不是 render？与 `autoFocus` 怎么选？`usePersistentReducer` 的复用边界？ | 待复习 |
| 2026-12-07 | 024 | 1) lazy chunk 加载失败后，为什么 `reset()` 和给边界加 `key` 都无效？真正能恢复的方案？2) Error Boundary 与 Suspense 的分工与嵌套顺序？3) 019–023 一周主线是什么？各自的 Vue 对应？ | 待复习 |
| 2026-12-15 | 024 | 1) lazy chunk 加载失败后，为什么 `reset()` 和给边界加 `key` 都无效？真正能恢复的方案？2) Error Boundary 与 Suspense 的分工与嵌套顺序？3) 019–023 一周主线是什么？各自的 Vue 对应？ | 待复习 |
| 2026-12-01 | 025 | 1) 四种组件模式的适用边界？compound 为什么用 Context？受控/非受控 API 怎么写？2) render props 与 Hook 的取舍？HOC 的问题与剩余场景？Vue 插槽/Mixin/composable 的对应？3) headless 的核心与落地？Tabs 的 aria / 键盘 / focus 管理要点？ | 部分完成（12-01 热身 Q1 0.85 / Q2 0.6；自定义组件受控切换无内置警告已纠正） |
| 2026-12-03 | 025 | 1) 四种组件模式的适用边界？compound 为什么用 Context？受控/非受控 API 怎么写？2) render props 与 Hook 的取舍？HOC 的问题与剩余场景？Vue 插槽/Mixin/composable 的对应？3) headless 的核心与落地？Tabs 的 aria / 键盘 / focus 管理要点？ | 待复习 |
| 2026-12-07 | 025 | 1) 四种组件模式的适用边界？compound 为什么用 Context？受控/非受控 API 怎么写？2) render props 与 Hook 的取舍？HOC 的问题与剩余场景？Vue 插槽/Mixin/composable 的对应？3) headless 的核心与落地？Tabs 的 aria / 键盘 / focus 管理要点？ | 待复习 |
| 2026-12-15 | 025 | 1) 四种组件模式的适用边界？compound 为什么用 Context？受控/非受控 API 怎么写？2) render props 与 Hook 的取舍？HOC 的问题与剩余场景？Vue 插槽/Mixin/composable 的对应？3) headless 的核心与落地？Tabs 的 aria / 键盘 / focus 管理要点？ | 待复习 |
| 2026-12-02 | 026 | 1) 泛型组件推断来源与约束？`.tsx` 箭头泛型坑？`memo()` 对泛型的影响？Vue `generic="T"` 对应？2) 多态 `as` 的 Props 组合（`Omit` 两个作用）？ref 为什么用 `{ ref?: RefOf<C> }`？内部断言如何隔离？3) 判别联合 + `never` 如何消灭非法组合？受控/非受控严格联合的副作用？`ComponentProps` 家族与 React 19 ref-as-prop？ | 已完成（12-03 热身 Q1/Q2 覆盖泛型与多态；Q3 已于 12-02 覆盖） |
| 2026-12-04 | 026 | 1) 泛型组件推断来源与约束？`.tsx` 箭头泛型坑？`memo()` 对泛型的影响？Vue `generic="T"` 对应？2) 多态 `as` 的 Props 组合（`Omit` 两个作用）？ref 为什么用 `{ ref?: RefOf<C> }`？内部断言如何隔离？3) 判别联合 + `never` 如何消灭非法组合？受控/非受控严格联合的副作用？`ComponentProps` 家族与 React 19 ref-as-prop？ | 待复习 |
| 2026-12-08 | 026 | 1) 泛型组件推断来源与约束？`.tsx` 箭头泛型坑？`memo()` 对泛型的影响？Vue `generic="T"` 对应？2) 多态 `as` 的 Props 组合（`Omit` 两个作用）？ref 为什么用 `{ ref?: RefOf<C> }`？内部断言如何隔离？3) 判别联合 + `never` 如何消灭非法组合？受控/非受控严格联合的副作用？`ComponentProps` 家族与 React 19 ref-as-prop？ | 待复习 |
| 2026-12-16 | 026 | 1) 泛型组件推断来源与约束？`.tsx` 箭头泛型坑？`memo()` 对泛型的影响？Vue `generic="T"` 对应？2) 多态 `as` 的 Props 组合（`Omit` 两个作用）？ref 为什么用 `{ ref?: RefOf<C> }`？内部断言如何隔离？3) 判别联合 + `never` 如何消灭非法组合？受控/非受控严格联合的副作用？`ComponentProps` 家族与 React 19 ref-as-prop？ | 未覆盖，顺延（052 补测占用） |
| 2026-12-03 | 027 | 1) 重渲染触发来源与 bailout？memo 浅比较/失效场景/Context 穿透？2) useMemo / useCallback 的职责、依赖规则、代价与 stale closure？React 为什么不能保证缓存命中？3) 结构优化顺序与 Profiler 流程？Compiler 后手写边界？Vue `computed` / `v-memo` 对应？ | 已完成（12-03 热身 Q2 0.8；bailout/缓存取舍已讲评） |
| 2026-12-05 | 027 | 1) 重渲染触发来源与 bailout？memo 浅比较/失效场景/Context 穿透？2) useMemo / useCallback 的职责、依赖规则、代价与 stale closure？React 为什么不能保证缓存命中？3) 结构优化顺序与 Profiler 流程？Compiler 后手写边界？Vue `computed` / `v-memo` 对应？ | 待复习 |
| 2026-12-09 | 027 | 1) 重渲染触发来源与 bailout？memo 浅比较/失效场景/Context 穿透？2) useMemo / useCallback 的职责、依赖规则、代价与 stale closure？React 为什么不能保证缓存命中？3) 结构优化顺序与 Profiler 流程？Compiler 后手写边界？Vue `computed` / `v-memo` 对应？ | 已完成（12-09 热身 Q3 0.95；bailout 与 Compiler 边界已答） |
| 2026-12-17 | 027 | 1) 重渲染触发来源与 bailout？memo 浅比较/失效场景/Context 穿透？2) useMemo / useCallback 的职责、依赖规则、代价与 stale closure？React 为什么不能保证缓存命中？3) 结构优化顺序与 Profiler 流程？Compiler 后手写边界？Vue `computed` / `v-memo` 对应？ | 待复习 |
| 2026-12-04 | 029 | 1) debounce / throttle / `useDeferredValue` 的边界？搜索为什么用 debounce？2) AbortController + cleanup + 守卫如何解决竞态？`AbortError` 与 ignore flag 的区别？3) 搜索状态机与空状态设计？Vue `watch` / `onCleanup` / VueUse 的对应？ | 待复习 |
| 2026-12-06 | 029 | 1) debounce / throttle / `useDeferredValue` 的边界？搜索为什么用 debounce？2) AbortController + cleanup + 守卫如何解决竞态？`AbortError` 与 ignore flag 的区别？3) 搜索状态机与空状态设计？Vue `watch` / `onCleanup` / VueUse 的对应？ | 待复习 |
| 2026-12-10 | 029 | 1) debounce / throttle / `useDeferredValue` 的边界？搜索为什么用 debounce？2) AbortController + cleanup + 守卫如何解决竞态？`AbortError` 与 ignore flag 的区别？3) 搜索状态机与空状态设计？Vue `watch` / `onCleanup` / VueUse 的对应？ | 部分完成（12-11 热身 Q2 0.85；Q1/Q3 顺延） |
| 2026-12-18 | 029 | 1) debounce / throttle / `useDeferredValue` 的边界？搜索为什么用 debounce？2) AbortController + cleanup + 守卫如何解决竞态？`AbortError` 与 ignore flag 的区别？3) 搜索状态机与空状态设计？Vue `watch` / `onCleanup` / VueUse 的对应？ | 待复习 |
| 2026-12-05 | 030 | 1) commit 为什么不可中断？`useEffect` 与 `useLayoutEffect` 分别在什么时机执行？StrictMode 双调用的三个目的？2) Effect cleanup 在哪些时刻执行？依赖变化时先 cleanup 还是先 setup？3) 条件调用 Hook 时第 n 个 hook 读到谁的 state？为什么不是「第 n+1 个 fiber」？ | 待复习 |
| 2026-12-07 | 030 | 1) `useDeferredValue` 与 debounce 的区别？为什么不能替代取消请求？2) `useImperativeHandle` 的 deps 省略 / `[]` / `[count]` 分别什么行为？3) 多态组件内部断言如何隔离，避免泄漏给调用方？ | 待复习 |
| 2026-12-11 | 030 | 1) 代码挑错：fetch 失败 / 4xx / Abort 各缺什么处理？失败时 loading 与 UI 会怎样？2) 判别联合 + `never` 的三层分工？3) 闭包三解法与适用场景？ | 待复习 |
| 2026-12-19 | 030 | 1) render 三性质与 commit 子阶段？2) React 19 ref callback cleanup 与对象 ref 的卸载行为差异？3) Context 变化时谁重渲染？三种优化？ | 待复习 |
| 2026-12-05 | 031 | 1) 并发 render 可在哪些时机让出主线程？2) 丢弃 work-in-progress 时页面显示什么？3) 为什么 render 中修改模块变量不会被撤销？ | 待复习 |
| 2026-12-07 | 031 | 1) 搜索框与结果列表如何划分优先级？2) 自动批处理解决什么问题？3) Vue 的 nextTick 等待什么？ | 待复习 |
| 2026-12-11 | 031 | 1) 搜索 a 的结果还在算时输入 ab，画出一次可能的提交顺序。2) 100 ms 同步过滤运行期间，按键最早何时能被处理？3) 防抖、索引、Web Worker 各影响哪一项成本？ | 待复习 |
| 2026-12-19 | 031 | 1) current 与 work-in-progress 分别保存什么？2) 为什么组件执行后可能没有 DOM mutation？3) transition 回调什么时候运行，React 调度的是什么？ | 待复习 |
| 2026-12-05 | 032 | 1) 为什么受控输入的 setter 要直接调用？2) 如何让 Result 在输入先提交时跳过渲染？3) isPending 适合提示什么？ | 待复习 |
| 2026-12-07 | 032 | 1) 普通工具函数如何标记一次 Transition？2) 页面需要 pending 时如何接入？3) 为什么回调里的同步重计算仍会阻塞？ | 待复习 |
| 2026-12-11 | 032 | 1) 普通 Tab 切换挂起时显示什么？2) Transition 版等待时显示什么？3) 改变 Suspense 边界的 key 会怎样？ | 待复习 |
| 2026-12-19 | 032 | 1) Transition 标记的是什么？2) await 后的 setter 如何标记？3) 如何用 Profiler 验证输入提交时旧结果跳过渲染？ | 待复习 |
| 2026-12-05 | 033 | 1) 输入由 a 变成 ab，先提交时即时和延迟查询各是什么？2) 列表追上后 isStale 是什么？3) 为什么可以跳过 Result 的这次渲染？ | 待复习 |
| 2026-12-07 | 033 | 1) 只有查询 prop 时如何延迟列表更新？2) 掌握 setter 时如何标记结果更新？3) 如何用 debounce 减少请求次数？ | 待复习 |
| 2026-12-11 | 033 | 1) useDeferredValue(expensiveFilter(query)) 先执行哪一步？2) 过滤计算应放在哪个组件？3) 为什么过时提示放在慢列表外？ | 待复习 |
| 2026-12-19 | 033 | 1) 延迟值有固定等待时间吗？2) 后续输入到来时，未完成的结果渲染会怎样？3) 如何从 Profiler 验证列表跳过渲染？ | 待复习 |
| 2026-12-05 | 034 | 1) subscribe 和 getSnapshot 各负责什么？2) increment 应先发布快照还是先通知？3) 为什么组件要使用 Hook 返回的快照？ | 待复习 |
| 2026-12-07 | 034 | 1) 原地修改快照会让 Object.is 怎样判断？2) 每次读取都返回新对象会怎样？3) 对象快照应该在什么时候替换？ | 待复习 |
| 2026-12-11 | 034 | 1) 用两个消费者读到不同版本解释 tearing。2) Transition 提交前检测到快照变化会怎样？3) 显式延迟搜索结果和 tearing 有何区别？ | 待复习 |
| 2026-12-19 | 034 | 1) 组件卸载时怎样移除订阅？2) 重挂载时如何读到当前值？3) getServerSnapshot 在哪些阶段使用？ | 待复习 |
| 2026-12-06 | 035 | 1) WebSocket 订阅为何用 useEffect？2) 首帧浮层定位为何用 useLayoutEffect？3) layout effect 对绘制有什么代价？ | 待复习 |
| 2026-12-08 | 035 | 1) useEffect 何时可能早于绘制执行？2) 看不到闪烁能否说明两种 Effect 时序相同？3) 如何让浮层对照每轮都用相同初始位置？ | 部分完成（12-08 热身 Q2 未答；绘制前执行条件已讲评，12-10 复测；Q2/Q3 顺延） |
| 2026-12-12 | 035 | 1) 被丢弃的 render 会执行 Effect setup 吗？2) render 中的外部写入如何受影响？3) 依赖变化时 cleanup 和 setup 谁先执行？ | 待复习 |
| 2026-12-20 | 035 | 1) 样式注入为何要早于 layout effects？2) 为什么 insertion effect 不适合读 ref 测量？3) Vue post watcher 保证的是哪个时点？ | 待复习 |
| 2026-12-06 | 036 | 1) actualDuration 衡量什么？2) commitTime 是什么？3) 用什么证据比较按键到字符绘制的延迟？ | 待复习 |
| 2026-12-08 | 036 | 1) 火焰图灰色斜纹表示什么？2) 怎样用两次提交验证选项与图表分开更新？3) 为什么列表总耗时相近时输入仍可能更跟手？ | 部分完成（12-08 热身 Q1 灰色斜纹正确；Q2/Q3 顺延） |
| 2026-12-12 | 036 | 1) Transition 改变哪类调度？2) 为什么 100 ms 同步计算仍会阻塞？3) 什么时候适合用 Worker？ | 待复习 |
| 2026-12-20 | 036 | 1) 对照录制要固定哪些变量？2) 为什么要区分首次挂载与更新？3) 怎样定位 DOM 更新和浏览器布局的成本？ | 待复习 |
| 2026-12-06 | 037 | 1) 普通 form action 的第几个参数是 FormData？2) 包装成 useActionState 后参数如何变化？3) previousState 首次和之后各来自哪里？ | 待复习 |
| 2026-12-08 | 037 | 1) SubmitButton 在哪里调用 useFormStatus？2) FormLab 怎样读取 Action 的 pending？3) 草稿和保存结果为什么分别维护？ | 部分完成（12-08 热身 Q1 机制已讲评、Q2 父组件 isPending 正确；12-10 复测；Q3 顺延） |
| 2026-12-12 | 037 | 1) 昵称太短如何反馈？2) 意外异常交给哪个边界？3) 保存期间允许继续编辑时，如何避免成功回调清掉新草稿？ | 待复习 |
| 2026-12-20 | 037 | 1) JS 加载前提交需要什么服务端能力？2) permalink 是否必填，它指定什么？3) 目标页需要渲染什么表单？ | 待复习 |
| 2026-12-06 | 038 | 1) 请求等待期间确认值和展示值各是什么？2) 成功后为什么要更新确认值？3) 失败时需要手动把旧值写回吗？ | 待复习 |
| 2026-12-08 | 038 | 1) 乐观 setter 为什么放在 Action 内？2) 旧错误为何在 Transition 外清空？3) 同次点击的这两个更新能一起提交吗？ | 未完成，顺延（12-08 未覆盖） |
| 2026-12-12 | 038 | 1) await 后如何将确认值更新标记为 Transition？2) 收尾为何不一定单独提交？3) 怎样在 Profiler 中区分确认值更新与 pending 结束？ | 待复习 |
| 2026-12-20 | 038 | 1) 乐观删除评论失败时谁让评论恢复？2) 错误提示由谁维护？3) 连续操作时为什么要明确提交次序？ | 待复习 |
| 2026-12-09 | 043 | 1) 状态归属的四条判据按什么顺序问？为什么「更新频率」不决定归属？2) 「已提交关键词」为什么不能由输入框字符派生？要支持分享链接，权威移到哪？3) 服务端列表为什么不能复制进 `useState`？TanStack Query 接管后哪些职责从 reducer 迁移走？ | 部分完成（12-09 热身 Q1 0.7；生命周期判据漏答，Q2/Q3 顺延） |
| 2026-12-11 | 043 | 1) 状态归属的四条判据按什么顺序问？为什么「更新频率」不决定归属？2) 「已提交关键词」为什么不能由输入框字符派生？要支持分享链接，权威移到哪？3) 服务端列表为什么不能复制进 `useState`？TanStack Query 接管后哪些职责从 reducer 迁移走？ | 部分完成（12-11 热身 Q2 0.5；Q1/Q3 顺延） |
| 2026-12-15 | 043 | 1) 状态归属的四条判据按什么顺序问？为什么「更新频率」不决定归属？2) 「已提交关键词」为什么不能由输入框字符派生？要支持分享链接，权威移到哪？3) 服务端列表为什么不能复制进 `useState`？TanStack Query 接管后哪些职责从 reducer 迁移走？ | 待复习 |
| 2026-12-23 | 043 | 1) 状态归属的四条判据按什么顺序问？为什么「更新频率」不决定归属？2) 「已提交关键词」为什么不能由输入框字符派生？要支持分享链接，权威移到哪？3) 服务端列表为什么不能复制进 `useState`？TanStack Query 接管后哪些职责从 reducer 迁移走？ | 待复习 |
| 2026-12-11 | 044 | 1) selector 返回新对象为什么在 v5 触发无限循环？React 在哪两个时机调用 `getSnapshot`？`useShallow` / 拆 selector 各适用什么场景？2) Zustand 的一次 `set` 如何到达 React 重渲染？`useSyncExternalStore` 的一致性检查保证的是「最新」还是「一致」？tearing 是什么？3) persist 在异步 storage 和 SSR 下各有什么首屏问题？`hasHydrated` / `skipHydration` 怎么用？`version` / `migrate` 的触发条件与失败回退是什么？ | 部分完成（12-11 热身 Q1 1.0、Q3 0.5；Q2 顺延） |
| 2026-12-13 | 044 | 1) selector 返回新对象为什么在 v5 触发无限循环？React 在哪两个时机调用 `getSnapshot`？`useShallow` / 拆 selector 各适用什么场景？2) Zustand 的一次 `set` 如何到达 React 重渲染？`useSyncExternalStore` 的一致性检查保证的是「最新」还是「一致」？tearing 是什么？3) persist 在异步 storage 和 SSR 下各有什么首屏问题？`hasHydrated` / `skipHydration` 怎么用？`version` / `migrate` 的触发条件与失败回退是什么？ | 部分完成（12-13 热身 Q2 0.85；Q1 已于 12-11 覆盖；Q3 persist 细节待巩固） |
| 2026-12-17 | 044 | 1) selector 返回新对象为什么在 v5 触发无限循环？React 在哪两个时机调用 `getSnapshot`？`useShallow` / 拆 selector 各适用什么场景？2) Zustand 的一次 `set` 如何到达 React 重渲染？`useSyncExternalStore` 的一致性检查保证的是「最新」还是「一致」？tearing 是什么？3) persist 在异步 storage 和 SSR 下各有什么首屏问题？`hasHydrated` / `skipHydration` 怎么用？`version` / `migrate` 的触发条件与失败回退是什么？ | 待复习 |
| 2026-12-25 | 044 | 1) selector 返回新对象为什么在 v5 触发无限循环？React 在哪两个时机调用 `getSnapshot`？`useShallow` / 拆 selector 各适用什么场景？2) Zustand 的一次 `set` 如何到达 React 重渲染？`useSyncExternalStore` 的一致性检查保证的是「最新」还是「一致」？tearing 是什么？3) persist 在异步 storage 和 SSR 下各有什么首屏问题？`hasHydrated` / `skipHydration` 怎么用？`version` / `migrate` 的触发条件与失败回退是什么？ | 待复习 |
| 2026-12-13 | 047 | 1) 状态归属的四条判据按什么顺序问？为什么 `filter`、表单草稿、派生值不进 store？2) persist 的 `migrate` 为什么救不了裸数组旧数据？`legacyAwareStorage` / `migrate` / `merge` / `partialize` 各负责什么？3) `TaskItem` 为什么需要 `memo` + id selector？1000 条任务时 `find` 的成本与 `Record<id, Task>` 优化？ | 已完成（12-12 定向复测 2/2；12-13 不重复） |
| 2026-12-15 | 047 | 1) 状态归属的四条判据按什么顺序问？为什么 `filter`、表单草稿、派生值不进 store？2) persist 的 `migrate` 为什么救不了裸数组旧数据？`legacyAwareStorage` / `migrate` / `merge` / `partialize` 各负责什么？3) `TaskItem` 为什么需要 `memo` + id selector？1000 条任务时 `find` 的成本与 `Record<id, Task>` 优化？ | 待复习 |
| 2026-12-19 | 047 | 1) 状态归属的四条判据按什么顺序问？为什么 `filter`、表单草稿、派生值不进 store？2) persist 的 `migrate` 为什么救不了裸数组旧数据？`legacyAwareStorage` / `migrate` / `merge` / `partialize` 各负责什么？3) `TaskItem` 为什么需要 `memo` + id selector？1000 条任务时 `find` 的成本与 `Record<id, Task>` 优化？ | 待复习 |
| 2026-12-27 | 047 | 1) 状态归属的四条判据按什么顺序问？为什么 `filter`、表单草稿、派生值不进 store？2) persist 的 `migrate` 为什么救不了裸数组旧数据？`legacyAwareStorage` / `migrate` / `merge` / `partialize` 各负责什么？3) `TaskItem` 为什么需要 `memo` + id selector？1000 条任务时 `find` 的成本与 `Record<id, Task>` 优化？ | 待复习 |
| 2026-12-13 | 048 | 1) Admin 场景：服务端列表、已提交筛选/分页、主题、备注草稿、退款向导分别放哪？用判据解释。2) Context / Zustand / Redux 的订阅与渲染差异？Jotai / XState 的增量价值与不该用的场景？3) 迁移最大的风险与两条防范？Query 接管服务端状态的职责有哪些？ | 部分完成（12-13 热身：Q1 0.8、Q2 0.4；迁移防范需复测，Q3 未覆盖） |
| 2026-12-15 | 048 | 1) Admin 场景：服务端列表、已提交筛选/分页、主题、备注草稿、退款向导分别放哪？用判据解释。2) Context / Zustand / Redux 的订阅与渲染差异？Jotai / XState 的增量价值与不该用的场景？3) 迁移最大的风险与两条防范？Query 接管服务端状态的职责有哪些？ | 待复习 |
| 2026-12-19 | 048 | 1) Admin 场景：服务端列表、已提交筛选/分页、主题、备注草稿、退款向导分别放哪？用判据解释。2) Context / Zustand / Redux 的订阅与渲染差异？Jotai / XState 的增量价值与不该用的场景？3) 迁移最大的风险与两条防范？Query 接管服务端状态的职责有哪些？ | 待复习 |
| 2026-12-27 | 048 | 1) Admin 场景：服务端列表、已提交筛选/分页、主题、备注草稿、退款向导分别放哪？用判据解释。2) Context / Zustand / Redux 的订阅与渲染差异？Jotai / XState 的增量价值与不该用的场景？3) 迁移最大的风险与两条防范？Query 接管服务端状态的职责有哪些？ | 待复习 |
| 2026-12-14 | 049 | 1) staleTime 与 gcTime 分别控制什么？默认值是多少？为什么 stale 但仍有人订阅的缓存不会被回收？2) 两个组件挂同一个 queryKey：请求几次？`isPending` 由什么决定？卸载后缓存何时删除？重挂载先显示什么、何时发请求？3) queryKey 设计错误如何导致串数据？`invalidateQueries` 的前缀匹配如何工作？为什么 Query 数据不能复制进 Zustand？ | 已完成（12-14 热身 Q1 0.9、Q2 0.7；Q3 于 051 热身覆盖） |
| 2026-12-16 | 049 | 1) staleTime 与 gcTime 分别控制什么？默认值是多少？为什么 stale 但仍有人订阅的缓存不会被回收？2) 两个组件挂同一个 queryKey：请求几次？`isPending` 由什么决定？卸载后缓存何时删除？重挂载先显示什么、何时发请求？3) queryKey 设计错误如何导致串数据？`invalidateQueries` 的前缀匹配如何工作？为什么 Query 数据不能复制进 Zustand？ | 未覆盖，顺延（052 补测占用） |
| 2026-12-20 | 049 | 1) staleTime 与 gcTime 分别控制什么？默认值是多少？为什么 stale 但仍有人订阅的缓存不会被回收？2) 两个组件挂同一个 queryKey：请求几次？`isPending` 由什么决定？卸载后缓存何时删除？重挂载先显示什么、何时发请求？3) queryKey 设计错误如何导致串数据？`invalidateQueries` 的前缀匹配如何工作？为什么 Query 数据不能复制进 Zustand？ | 待复习 |
| 2026-12-28 | 049 | 1) staleTime 与 gcTime 分别控制什么？默认值是多少？为什么 stale 但仍有人订阅的缓存不会被回收？2) 两个组件挂同一个 queryKey：请求几次？`isPending` 由什么决定？卸载后缓存何时删除？重挂载先显示什么、何时发请求？3) queryKey 设计错误如何导致串数据？`invalidateQueries` 的前缀匹配如何工作？为什么 Query 数据不能复制进 Zustand？ | 待复习 |
| 2026-12-15 | 050 | 1) mutation 与 query 的差异（缓存 / 去重 / 重试 / 触发）？`mutate` 与 `mutateAsync` 的错误处理各是什么？2) 乐观更新五步？`cancelQueries` 防什么？`onError` 回滚什么？`onSettled` 为什么还要 invalidate？3) `useInfiniteQuery` 的 `initialPageParam` / `getNextPageParam` / `hasNextPage` 如何配合？页码与游标怎么选？失效无限查询的代价与 `maxPages` 的作用？ | 部分完成（051 热身 Q1 0.9、Q3 0.7；useInfiniteQuery / maxPages 顺延） |
| 2026-12-17 | 050 | 1) mutation 与 query 的差异（缓存 / 去重 / 重试 / 触发）？`mutate` 与 `mutateAsync` 的错误处理各是什么？2) 乐观更新五步？`cancelQueries` 防什么？`onError` 回滚什么？`onSettled` 为什么还要 invalidate？3) `useInfiniteQuery` 的 `initialPageParam` / `getNextPageParam` / `hasNextPage` 如何配合？页码与游标怎么选？失效无限查询的代价与 `maxPages` 的作用？ | 待复习 |
| 2026-12-21 | 050 | 1) mutation 与 query 的差异（缓存 / 去重 / 重试 / 触发）？`mutate` 与 `mutateAsync` 的错误处理各是什么？2) 乐观更新五步？`cancelQueries` 防什么？`onError` 回滚什么？`onSettled` 为什么还要 invalidate？3) `useInfiniteQuery` 的 `initialPageParam` / `getNextPageParam` / `hasNextPage` 如何配合？页码与游标怎么选？失效无限查询的代价与 `maxPages` 的作用？ | 待复习 |
| 2026-12-29 | 050 | 1) mutation 与 query 的差异（缓存 / 去重 / 重试 / 触发）？`mutate` 与 `mutateAsync` 的错误处理各是什么？2) 乐观更新五步？`cancelQueries` 防什么？`onError` 回滚什么？`onSettled` 为什么还要 invalidate？3) `useInfiniteQuery` 的 `initialPageParam` / `getNextPageParam` / `hasNextPage` 如何配合？页码与游标怎么选？失效无限查询的代价与 `maxPages` 的作用？ | 待复习 |
| 2026-12-15 | 051 | 1) `enabled: false` 时 `status` / `fetchStatus` / `isPending` / `isLoading` / `isFetching` 各是什么？为什么不能用 `isLoading` 判断依赖未就绪？2) `queryClient.query` / `prefetchQuery` / `fetchQuery` / `ensureQueryData` 的演进关系？预取的 `staleTime` 和组件 `staleTime` 各管什么？失败怎么处理？3) SSR 的完整流程？为什么每请求一个 QueryClient？`staleTime` 为什么建议大于 0？`dehydrate` 默认包含哪些 query？ | 部分完成（12-15 052 热身覆盖 Q2 预取 API；Q1/Q3 顺延） |
| 2026-12-17 | 051 | 1) `enabled: false` 时 `status` / `fetchStatus` / `isPending` / `isLoading` / `isFetching` 各是什么？为什么不能用 `isLoading` 判断依赖未就绪？2) `queryClient.query` / `prefetchQuery` / `fetchQuery` / `ensureQueryData` 的演进关系？预取的 `staleTime` 和组件 `staleTime` 各管什么？失败怎么处理？3) SSR 的完整流程？为什么每请求一个 QueryClient？`staleTime` 为什么建议大于 0？`dehydrate` 默认包含哪些 query？ | 待复习 |
| 2026-12-21 | 051 | 1) `enabled: false` 时 `status` / `fetchStatus` / `isPending` / `isLoading` / `isFetching` 各是什么？为什么不能用 `isLoading` 判断依赖未就绪？2) `queryClient.query` / `prefetchQuery` / `fetchQuery` / `ensureQueryData` 的演进关系？预取的 `staleTime` 和组件 `staleTime` 各管什么？失败怎么处理？3) SSR 的完整流程？为什么每请求一个 QueryClient？`staleTime` 为什么建议大于 0？`dehydrate` 默认包含哪些 query？ | 待复习 |
| 2026-12-29 | 051 | 1) `enabled: false` 时 `status` / `fetchStatus` / `isPending` / `isLoading` / `isFetching` 各是什么？为什么不能用 `isLoading` 判断依赖未就绪？2) `queryClient.query` / `prefetchQuery` / `fetchQuery` / `ensureQueryData` 的演进关系？预取的 `staleTime` 和组件 `staleTime` 各管什么？失败怎么处理？3) SSR 的完整流程？为什么每请求一个 QueryClient？`staleTime` 为什么建议大于 0？`dehydrate` 默认包含哪些 query？ | 待复习 |
| 2026-12-17 | 052 | 1) 数据层分几层、依赖方向是什么？为什么 HTTP client 不能 import React / Query？2) 错误分哪几类、哪些可重试？为什么 4xx 业务错误和 mutation 不重试？`AbortSignal.any` 如何区分取消与超时？3) DTO 与领域模型为何分开、运行时校验放哪层？Query 的 `signal` 路径、retry predicate 位置、取消时 UI 如何表现？ | 待复习 |
| 2026-12-19 | 052 | 1) 数据层分几层、依赖方向是什么？为什么 HTTP client 不能 import React / Query？2) 错误分哪几类、哪些可重试？为什么 4xx 业务错误和 mutation 不重试？`AbortSignal.any` 如何区分取消与超时？3) DTO 与领域模型为何分开、运行时校验放哪层？Query 的 `signal` 路径、retry predicate 位置、取消时 UI 如何表现？ | 待复习 |
| 2026-12-23 | 052 | 1) 数据层分几层、依赖方向是什么？为什么 HTTP client 不能 import React / Query？2) 错误分哪几类、哪些可重试？为什么 4xx 业务错误和 mutation 不重试？`AbortSignal.any` 如何区分取消与超时？3) DTO 与领域模型为何分开、运行时校验放哪层？Query 的 `signal` 路径、retry predicate 位置、取消时 UI 如何表现？ | 待复习 |
| 2026-12-31 | 052 | 1) 数据层分几层、依赖方向是什么？为什么 HTTP client 不能 import React / Query？2) 错误分哪几类、哪些可重试？为什么 4xx 业务错误和 mutation 不重试？`AbortSignal.any` 如何区分取消与超时？3) DTO 与领域模型为何分开、运行时校验放哪层？Query 的 `signal` 路径、retry predicate 位置、取消时 UI 如何表现？ | 待复习 |
| 2026-12-23 | 053 | 1) 轮询 / SSE / WebSocket 各适合什么场景？SSE 的重连、事件格式、鉴权限制是什么？2) 实时事件如何同步 Query 缓存？`setQueryData` 与 `invalidateQueries` 的语义、代价与适用场景？重复 / 乱序 / 丢失怎么处理？3) 断线重连如何设计（退避 + jitter、心跳、`Last-Event-ID`、重连后校准、轮询兜底）？StrictMode 下连接为什么两次、cleanup 清理什么、`useEffectEvent` 解决什么？ | 待复习 |
| 2026-12-25 | 053 | 1) 轮询 / SSE / WebSocket 各适合什么场景？SSE 的重连、事件格式、鉴权限制是什么？2) 实时事件如何同步 Query 缓存？`setQueryData` 与 `invalidateQueries` 的语义、代价与适用场景？重复 / 乱序 / 丢失怎么处理？3) 断线重连如何设计（退避 + jitter、心跳、`Last-Event-ID`、重连后校准、轮询兜底）？StrictMode 下连接为什么两次、cleanup 清理什么、`useEffectEvent` 解决什么？ | 待复习 |
| 2026-12-29 | 053 | 1) 轮询 / SSE / WebSocket 各适合什么场景？SSE 的重连、事件格式、鉴权限制是什么？2) 实时事件如何同步 Query 缓存？`setQueryData` 与 `invalidateQueries` 的语义、代价与适用场景？重复 / 乱序 / 丢失怎么处理？3) 断线重连如何设计（退避 + jitter、心跳、`Last-Event-ID`、重连后校准、轮询兜底）？StrictMode 下连接为什么两次、cleanup 清理什么、`useEffectEvent` 解决什么？ | 待复习 |
| 2027-01-06 | 053 | 1) 轮询 / SSE / WebSocket 各适合什么场景？SSE 的重连、事件格式、鉴权限制是什么？2) 实时事件如何同步 Query 缓存？`setQueryData` 与 `invalidateQueries` 的语义、代价与适用场景？重复 / 乱序 / 丢失怎么处理？3) 断线重连如何设计（退避 + jitter、心跳、`Last-Event-ID`、重连后校准、轮询兜底）？StrictMode 下连接为什么两次、cleanup 清理什么、`useEffectEvent` 解决什么？ | 待复习 |

### 039–042 定向补课

| 日期 | 间隔 | 检索与实操 | 状态 |
|---|---|---|---|
| 2026-12-08 | 1 天 | 1) 重试为何要同时换 Promise 和恢复边界？ 2) 如何用 DevTools 确认目标组件经过 Compiler 优化？ 3) 草稿版本如何识别 A→B→A？ | 部分完成（12-08 热身 Q1 方向正确、恢复方案已讲评；Q2/Q3 顺延） |
| 2026-12-10 | 3 天 | 1) 核对当前构建中的 ViewTransition 和 addTransitionType，如何验证方向动画？ 2) 初始隐藏时何时渲染和启动 Effect？ 3) 评论读取和发布失败分别在哪里处理？ | 待复习 |
| 2026-12-14 | 7 天 | 1) 核对当前构建中的 Fragment ref，如何做最小验证？ 2) 去掉 useMemo 后订阅重连如何定位并验收？ 3) 切换订单时给边界换 key 有何影响？ | 未覆盖，顺延（并入后续热身） |
| 2026-12-22 | 15 天 | 1) 如何区分同订单刷新、切换订单和失败重试？ 2) 如何复测方向动画和组件的局部编译？ 3) 加载重试和发布成功时分别如何保护编辑中的草稿？ | 待复习 |

### 055 · React Router

| 日期 | 课时 | 复习问题 | 状态 |
|---|---|---|---|
| 2026-12-23 | 055 | 1) 列表进详情时哪些 loader 会执行，什么时候会复用根 loader？2) 导航提交与行内 fetcher 的等待状态、结果分别在哪里读？3) loader 如何复用 Query 缓存，action 后怎样同步 Query 数据？ | 待复习 |
| 2026-12-25 | 055 | 1) 列表进详情时哪些 loader 会执行，什么时候会复用根 loader？2) 导航提交与行内 fetcher 的等待状态、结果分别在哪里读？3) loader 如何复用 Query 缓存，action 后怎样同步 Query 数据？ | 待复习 |
| 2026-12-29 | 055 | 1) 列表进详情时哪些 loader 会执行，什么时候会复用根 loader？2) 导航提交与行内 fetcher 的等待状态、结果分别在哪里读？3) loader 如何复用 Query 缓存，action 后怎样同步 Query 数据？ | 待复习 |
| 2027-01-06 | 055 | 1) 列表进详情时哪些 loader 会执行，什么时候会复用根 loader？2) 导航提交与行内 fetcher 的等待状态、结果分别在哪里读？3) loader 如何复用 Query 缓存，action 后怎样同步 Query 数据？ | 待复习 |

### 054 · Dashboard 数据层

| 日期 | 课时 | 复习问题 | 状态 |
|---|---|---|---|
+| 2026-12-23 | 054 | 1) 为什么回滚要保存提交时的完整 query key 和旧页快照？2) 何时用服务端确认的总数修正最后一页，为什么用 replace？3) SSE 变更任务状态时，详情和分页列表分别怎么同步？ | 待复习 |
| 2026-12-25 | 054 | 1) 为什么回滚要保存提交时的完整 query key 和旧页快照？2) 何时用服务端确认的总数修正最后一页，为什么用 replace？3) SSE 变更任务状态时，详情和分页列表分别怎么同步？ | 待复习 |
| 2026-12-29 | 054 | 1) 为什么回滚要保存提交时的完整 query key 和旧页快照？2) 何时用服务端确认的总数修正最后一页，为什么用 replace？3) SSE 变更任务状态时，详情和分页列表分别怎么同步？ | 待复习 |
| 2027-01-06 | 054 | 1) 为什么回滚要保存提交时的完整 query key 和旧页快照？2) 何时用服务端确认的总数修正最后一页，为什么用 replace？3) SSE 变更任务状态时，详情和分页列表分别怎么同步？ | 待复习 |

### 057 · 表单工程

| 日期 | 课时 | 复习问题 | 状态 |
|---|---|---|---|
| 2026-12-25 | 057 | 1) 原生输入和受控 Select 分别怎样接入 RHF？2) 下一步和最终提交怎样校验，密码一致性错误怎样归属？3) 邮箱占用后怎样切回第一步并在挂载后聚焦？ | 待复习 |
| 2026-12-27 | 057 | 1) 原生输入和受控 Select 分别怎样接入 RHF？2) 下一步和最终提交怎样校验，密码一致性错误怎样归属？3) 邮箱占用后怎样切回第一步并在挂载后聚焦？ | 待复习 |
| 2026-12-31 | 057 | 1) 原生输入和受控 Select 分别怎样接入 RHF？2) 下一步和最终提交怎样校验，密码一致性错误怎样归属？3) 邮箱占用后怎样切回第一步并在挂载后聚焦？ | 待复习 |
| 2027-01-08 | 057 | 1) 原生输入和受控 Select 分别怎样接入 RHF？2) 下一步和最终提交怎样校验，密码一致性错误怎样归属？3) 邮箱占用后怎样切回第一步并在挂载后聚焦？ | 待复习 |

## 待解决疑问

| 日期 | 问题 | 结论/状态 |
|---|---|---|
| 2026-11-20 | 006 知识地图缺 001 节点句；阶段 0 验收表述待最终确认；闭卷自测未做 | 已解决（11-20）：001 代填；验收表述通过；自测 3.6/5 已讲评 |
| 2026-11-25 | 复习队列积压：11-25 到期的 004/007-011 未做 | 顺延；11-26 优先 015/013/014，其余分批进热身 |
| 2026-11-26 | 11-26 到期复习：015/016/017 与顺延 013/014/003 | 热身覆盖 013/014/015/016/017 部分；003 与其余子题顺延，分批进热身 |
| 2026-11-26 | 019 暂停：前三个 demo 完成，Media / Imperative / RefLab / 自测未做 | 已收尾（11-27）：5 个 demo、自测 5.1/6、检查通过 |
| 2026-11-27 | 11-27 到期 005/006/013/014 未覆盖；018 仅覆盖 Q1/Q2 | 顺延分批进热身；018 Q1 已于 020 热身答对，Q3 11-29 再测 |
| 2026-11-28 | 11-28 到期复习 015/016/017/019/020 | 热身覆盖 015/017/019/020 部分，016 未覆盖；其余子题顺延分批进热身 |
| 2026-11-28 | 021 代码由 Claude 代写，`typecheck/lint/build` 未执行 | 已确认（11-30 react-lab：typecheck/build 通过；lint 仅 day021 明知为反例的警告） |
| 2026-11-29 | 11-29 到期复习 007–011 / 018 Q3 / 021 / 017 复测未覆盖 | 顺延分批进热身 |
| 2026-11-29 | 022 运行观察与 `typecheck/lint/build` 未确认 | 类型检查已确认（11-30）；运行观察仍待补 |
| 2026-11-29 | 023 retry 行为已确认（count 从 0 开始，子树卸载后重挂载）；`typecheck/lint/build` 未确认 | 构建检查已确认（11-30）；重置语义 11-30 已复测 |
| 2026-11-29 | Error Boundary 重置语义补测仍弱 | 已复习（11-30 自测+补测通过；chunk 失败下 reset / 边界 key 均无效已纠正） |
| 2026-11-30 | 024 收尾：Suspense fallback 仍是文本，`loadTasks` / `saveTasks` 死代码 | `typecheck/lint/build` 已通过（11-30 用户本地）；骨架屏与死代码暂不处理 |
| 2026-11-30 | 025 运行时观察未回报：`TabsList` 日志实验、键盘 aria 实机行为 | 构建检查已通过；待用户 `pnpm dev` 验证 |
| 2026-11-30 | 025 部分实现由 Claude 代改（用户确认理解逻辑） | Tabs aria/键盘、HOC 提升、demo 拆分；用户需能独立复述四种模式取舍 |
| 2026-12-01 | 026 部分实现由 Claude 代做（`List` 收尾、`Box` 实现、type-tests、demo） | 用户确认理解逻辑；需能独立复述泛型 / 多态 / 判别联合 |
| 2026-12-01 | 026 dev 运行观察未回报（可选） | 需要时 `pnpm dev` 查看 Day026Demo |
| 2026-12-01 | 027 进行中：RenderCountLab / MemoCostLab 完成 | 已收尾（12-02）：Callback/Context/Profiler/App/自测完成；三件套通过 |
| 2026-12-01 | 027 收尾注意：`App.tsx` 入口被临时改写 | 已整理（12-02）：day025/026/027 入口恢复 |
| 2026-12-02 | 027 ProfilerLab 由 Claude 代做（用户此前未用过 Profiler） | 已讲评 `actualDuration` / `baseDuration` 与 DevTools 流程；需能独立解释 |
| 2026-12-03 | 028 测试内容按用户要求不进入复习队列 | 已确认：当前工作不需要前端测试，按需查文档；`daily/day-028.md` 已标注 |
| 2026-12-03 | 026 / 027 / 016 热身已覆盖；023 / 022 部分掌握 | 026 泛型/多态、027 重渲染、016 reducer 已答；023 捕获范围 / resetKeys、022 useDeferredValue 已讲评，12-06 再测 |
| 2026-12-03 | 003 / 015 / 017 今日到期未覆盖 | 继续顺延分批进热身 |
| 2026-12-03 | 029 完成；typecheck/lint/build 通过 | 已确认：用户回报全绿；测试按约定不进复习；`useUserSearch` 由 Claude 按用户要求重构 |
| 2026-12-03 | 029 lint 报 `react(set-state-in-effect)` | 已解决：改为请求键 + render 派生；lint 0 warnings；用户复述派生判据 0.85 |
| 2026-12-03 | 030 阶段 1 首测 74.9/100，未达 80 | 未通过：A 32.5/40，B 21.25/30，C 21.1/30；安排 030A 补强后 B 卷重测；通过前不进入阶段 2 |
| 2026-12-04 | 030 B 卷全量版重复过多，用户要求复测只考失分点 | 已调整：A/B 部分 58.5/70（83.6%）；C 部分不再整段考，定向 8 题由 Claude 代答（用户确认直接过）；阶段 1 判定通过 |
| 2026-12-04 | 定向 8 题由 Claude 代答，未由用户闭卷复述 | 答案已记录在 `daily/day-030a.md`；030 复习队列 12-05 起抽查 commit 可中断性 / StrictMode 三目的 / hook 链表 / 错误处理，面试前建议自测 |
| 2026-12-04 | 项目 A/B/C 2 分钟口述 review 未单独做 | 以 028 测试与 029 收尾记录替代；用户整体确认直接过，阶段 1 通过 |
| 2026-12-03 | 用户要求 a11y 内容不进入复习队列 | 已确认：日常用组件库，知道概念即可；030A Tabs 练习跳过，B 卷不考 a11y，后续复习不安排 |
| 2026-12-10 | 044 UI（CartLab/ThemeLab/Day044Demo）由 Claude 代补 | 用户确认「与平常前端开发经验一致」并验收通过；store 与实验逻辑由用户实现 |
| 2026-12-11 | RTK/RTK Query 是否深入与复习 | 已确认：只做了解，不进入复习队列；主力 Zustand，服务端状态以 TanStack Query 为主 |
| 2026-12-11 | Jotai / XState 是否复习 | 已确认：了解级，不进入复习队列；需要时再引入真实依赖 |
| 2026-12-12 | 047 收尾项：持久化手动验收、渲染日志对比、README / 对比表、闭卷自测 | 已解决（12-12）：旧裸数组迁移与「前进」渲染日志验收通过；自测 3.6/5，定向复测 2/2；README / 对比表已更新 |
| 2026-12-12 | 048 选型报告：Claude 起草、用户审阅；R2/R3 在讲评后作答 | 已定稿并完成自测/复测；间隔复习需独立复述 R2/R3；Query 细节由 049–050 正常覆盖 |
| 2026-12-22 | 053 用户要求跳过闭卷自测；12-17 ~ 12-21 到期复习未覆盖 | 053 按完成记录，题目进入 12-23 起复习队列；到期项顺延，在后续热身覆盖 052 / 051 / 050 |
| 2026-12-20 | 暂跳 054，先学习 055 | 合并后按主线记录保留 052、053 已完成，054 暂跳未完成；055 按 React Router 8.5.5 验收 |

## 薄弱点与补强

| 主题 | 表现 | 补强安排 | 状态 |
|---|---|---|---|
| 现代 React（并发/Actions/RSC） | Actions/useOptimistic/use/RSC 仅知道名词；Activity 跑过 demo | 阶段 2/4 正常推进 + 每日热身 | 待补 |
| 底层原理（Commit/Scheduler/Suspense） | Commit 子阶段混淆；Scheduler/Suspense 不清楚 | 阶段 5；Day 023/039 预热 | 待补 |
| 生态（Query/路由/表单/测试） | 知道名字，不清楚边界与选型 | 阶段 3 | 待补 |
| useEffect 依赖与清理 | 会用，但 cleanup 时机和依赖比较不完整 | Day 020–021 + 复习队列 | 已纠正（11-27，020 自测 5.3/6；内联依赖表述待补） |
| Context 重渲染 | 误以为只订阅需要的字段即可；内联 value 对象导致所有消费者额外重渲染 | Day 017 + 复习队列 | 已纠正（11-20），Day 017 巩固 |
| 工程化与 TS 严格项 | Vite 8 工具分工：预构建归属漏答（应归 Rolldown）；`strict` 8 项只答出 3 项 | Day 005 已讲；11-23 复习 | 待补 |
| 状态快照与不可变更新 | 012 Q4 快照读旧值解释正确；013 Q2 补测已说出 Object.is | Day 013–014 | 已掌握（11-24） |
| Vue/React 更新粒度 | 复述时两次说成「Vue 更新细粒度是组件级」；未说清 React 缺依赖追踪 | 007 热身 + 11-23 复习 | 已掌握（11-23，到期复习 Q3 正确） |
| RSC 水合 | 多次说成「RSC 无水合」；013 Q8 已答出 Client hydrate / Server 不 hydrate | 阶段 4 | 已掌握（11-24） |
| 嵌套不可变更新 | Day 013 Q3 展开缺属性名，语法不合法；补测正确 | Day 013 已讲；11-25 复习 | 已纠正（11-24） |
| 条件挂载 vs 提前 return | Day 013 Q6 只答了 Hooks 原因，没答生命周期差异 | Day 003 + 11-25 重测 | 部分掌握（11-24） |
| useMemo vs memo | 自测 Q2 把 useMemo 当作跳过子组件重渲染的手段 | Day 027 + 11-23 复习 | 待补 |
| JSX 编译与组件大小写 | 自测 Q2 没答出「字符串 tag vs 变量引用」 | Day 007 已讲；11-23 复习 | 已掌握（11-23，Q1 正确） |
| Fragment 短语法 key | 自测 Q4 说短语法能加 key | Day 007 已讲；11-23 复习 | 已复述（11-22） |
| 受控组件 | 011 Q6 曾把非受控重置时点说错；015 自测 Q2/Q3 细节不全，补测通过；11-28 热身未答出「只写 onChange」的方向 | Day 017 + 复习 | 部分（11-28 已分方向讲评） |
| 文件输入 | 015 Q4 忘记原因；补测已答出 value 只读/安全限制 | Day 019 + 复习 | 已复述（11-25） |
| v-model 修饰符 | 015 Q5 `.lazy` 未答；补测 onBlur | Day 015 已讲；11-26 复习 | 已复述（11-25） |
| Vue provide/inject vs Context | 017 Q6 简化；11-26 第二次热身答出「响应式来自 ref/reactive，与 provide 无关」，但 Context 按 Object.is 通知全体消费者仍未提 | 11-29 复习 + Day 017 | 部分纠正（11-26） |
| useMemo 滥用 | 项目 A 对 8 条数据的过滤用 useMemo；selectedTags 每次新数组导致依赖必变 | Day 027 + 11-23 复习 | 已修正（11-22） |
| 可选 prop 哨兵 | Layout 用 `footer !== null`，修正时又写成 `\|\|` 恒真 | Day 008 + 015 | 已修正（11-22） |
| 直接调用组件函数 | 自测 Q3 只说跳过 reconcile，没答出 Hooks 挂到父 fiber | Day 025 + 11-23 复习 | 已掌握（11-23，Q2 正确） |
| children 优化机制 | 自测 Q5 只说「静态 jsx」；复述时把 bailout 主体说成父组件 | Day 027 + 11-23 复习 | 已掌握（11-23，Q3 正确） |
| Commit 子阶段 | 自测 Q1 把浏览器绘制算成 commit 子阶段 | Day 087 + 11-23 复习 | 已掌握（11-23，Q3 正确） |
| 更新函数与批处理 | 009 写 4、012 写 4、013 写 0（正确 1/3）；014 Q5 已答对 | Day 014 + 11-25 复习 | 已掌握（11-24） |
| 批处理范围 | 014 Q1 把 React 17 的事件处理也说成「不批处理」 | Day 014 已讲；11-25 复习 | 已复述（11-24） |
| flushSync 次数 | 014 Q2 以为 flushSync 固定 render 3 次 | Day 014 已讲；11-25 复习 | 已复述（11-24） |
| index key 机制 | 010 Q1 答得不具体；012 Q5 仍说「跳过 DOM 更新」；013 Q7 已答对 | Day 010 已讲 | 已掌握（11-24） |
| 事件委托位置 | 热身时说监听器挂在 fiber 节点；自测 Q3 已答对根容器 | Day 010 已讲；11-23 复习 | 已掌握（11-23，Q5 正确） |
| Hooks 调用规则 | 006 已能正确解释：hook 状态按调用顺序存在 fiber 链表上，条件调用导致节点错位；022 自测只答出规则，未答出报错机制 | 阶段 5 Hooks 源码深化 + 11-30 复习 | 部分掌握（11-29） |
| reducer 纯度与 StrictMode | 补测只说现象，没说出同引用 bailout 与双调用目的 | Day 016 已讲；11-26 复习 | 已纠正（11-25） |
| never 的职责 | 把 never 当成消灭不可能状态的工具 | Day 016 已讲；11-26 复习 | 已纠正（11-25） |
| dispatch 队列语义 | 以为 dispatch 立刻执行 reducer、执行次数固定；11-26 复测 render 1 次对、reducer 次数仍错 | Day 016 已讲；11-29 复习；Day 020/089 深化 | 部分掌握（11-26 复测） |
| 状态分区判据 | 018 自测 Q1 只用「变化频率」；11-27 020 热身完整答出判据 | 11-29 复习 | 已纠正（11-27） |
| Context 重渲染机制 | 018 自测 Q4 混同；11-27 复测机制正确，漏「稳定 children」；11-28 热身仍说「消费者 + 后代」，需精确为「只调度消费者，后代按普通规则」 | 11-29 复习 + Day 027 | 部分纠正（11-28） |
| Pinia actions 映射 | 018 自测 Q5 把 actions 直接等同 dispatch | 018 复习 | 部分掌握（11-26） |
| 编辑草稿本地化 | 018 自测 Q6 未答出两种坏结局；11-27 复测只答出一种 | 11-29 复习 | 部分掌握（11-27） |
| render 期间读 ref | 019 RefVsStateLab 在 JSX 中直接读 countRef.current | 019 收尾修正 + 复习 | 已修正（11-27，state 快照） |
| ref callback cleanup | 019 FocusLab 返回 cleanup 但未清空 object ref，attach 日志为空 | 019 收尾修正 | 已修正（11-27，cleanup 置 null） |
| useRef 参数求值 | 019 检查点答「保存函数地址」；11-27 020 热身已完整答对 | 11-28 复习 | 已复述（11-27） |
| 内联对象 / 函数依赖 | 020 自测 Q1 只答比较规则；11-28 热身又把 `useRef` 当成稳定依赖的手段 | 021 + 11-29 复习 | 部分纠正（11-28，解法已讲评） |
| useEffectEvent identity | 021 自测 Q4 答成「identity 稳定」，与「进依赖每次 render 都执行」自相矛盾 | 021 补测 + 11-29 复习 | 已纠正（11-28，补测 2/2） |
| Effect 准入判据与场景 | 021 自测 Q1 只列派生 / 重置两类，漏交互、通知父级、链式、外部 store、初始化 | 11-29 复习 + 021 | 部分掌握（11-28） |
| 自定义 Hook 返回 object | 022 自测把「对象新引用」说成频繁 render；修复误答 useMemo / useCallback | 11-30 复习 + 022 | 已纠正（11-29 补测正确） |
| 防抖 vs useDeferredValue | 022 自测实现未说全，未答两者区别；补测基本正确 | 11-30 复习 | 部分纠正（11-29） |
| 自造 useFetch vs Query | 022 自测 Q6 0.4，只答竞态；Query 的缓存 / 去重 / 重试 / SSR 与 Vue composable 对比未答全 | 11-30 复习 + Day 049 | 部分掌握（11-29） |
| Error Boundary 捕获范围 | 023 自测 Q1 把 use(promise) reject 说成不捕获 | 11-30 复习 + 023 | 已纠正（11-29 补测） |
| Error Boundary 重置语义 | 023 自测 Q3 / 补测 Q2 把 reset 说成重置子组件 state；resetKeys 说成重挂载；key 与边界自身错误混淆 | 11-30 复习 + 023 | 基本掌握（11-30 首测仍说 key 可救 chunk 失败，补测纠正） |
| lazy / Vue 对照 | 023 自测 Q6 命名导出写错、Vue 映射未答 | 11-30 复习 + 阶段 4 | 部分掌握（11-29） |
| 媒体状态同步 | 11-27 热身 Q5 答「每次调用手动同步」，忽略 play() Promise 拒绝与事件驱动 | 019 复习 + Day 020 | 已修正（11-27，代码） |
| 持久化读写位置 | 024 首测把「render 里读」与「Effect 写入」混成「每次 render 都执行」 | 024 复习队列 | 已纠正（11-30 讲评） |
| 持久化 schema 与版本 key | 024 首测把版本 key 说成「让老数据依旧可用」；补测已区分丢弃 vs 迁移 | 024 复习队列 | 已纠正（11-30 补测） |
| lazy chunk 失败重试 | 023 复习与 024 首测两次认为 reset / 边界 key 可恢复；补测已说明 lazy 缓存 rejection、边界 key 无效 | 024 复习队列 + Day 039 | 部分掌握（11-30 补测正确，需再测） |
| 运行时数据校验 | 024 初版 `isTask` 只校验 status/priority，坏数据会在列表渲染崩溃 | 024 复习 + 028 测试 | 已修正（11-30 代码） |
| Context 与 element bailout 的边界 | 025 检查点把「Tabs setState 后 Context value 不变、Tab/Panel 不重渲染」答成三个「不会」；混淆 element 引用 bailout 与 Context 独立订阅 | 025 讲评 + 026 复习 | 已纠正（12-01 热身 Q1 答对） |
| HOC 创建位置 | 025 把 `withRenderLog` 写在 render 内，每次 mousemove 子树卸载重挂载；`displayName` 误写 `withAuth` | 025 review + 复习队列 | 已修正（11-30，oxlint static-components 验证） |
| Effect 订阅漏 `[]`（复发） | 025 `MouseTracker` / `useMouse` 两处 Effect 初次未传依赖数组；027 `MemoCostLab` 的 `setInterval` 再次漏 `[]` 且无 cleanup（第三次） | 025 review + 020/022 复习 + 027 收尾复测 | 已修正（12-01），复测通过（12-02） |
| 对照实验控制变量 | 027 `RenderCountLab` 初版 `PlainChild` 传变化 count、`MemoChild` 传常量，差异无法归因 memo | 027 复习 + 028 测试 | 已修正（12-01） |
| 重渲染 bailout 清单 | 027 自测 Q1 把 `useMemo` / `useCallback` 当成 bailout，漏 children 引用稳定与同引用 state | 027 复习队列 | 已纠正（12-02 补测 1.0） |
| 结构性优化机制 | 027 自测 Q4 只答「减少子组件渲染」，未展开状态下移 / children / 拆分的机制与项目 B 例子 | 027 复习 + 028 测试 | 基本掌握（12-02 补测 0.95） |
| Compiler 与 Vue 性能对照 | 027 自测 Q5 0.55；剩余手写场景与 `computed` / `v-memo` 映射不清 | 027 复习队列 + Day 041 | 已纠正（12-02 补测 0.9） |
| 受控切换警告范围 | 025 自测认为自定义组件受控/非受控切换也会控制台警告 | 025 讲评 + 026 | 已纠正（12-01 热身 Q2 重新讲评：仅原生表单控件警告） |
| render props / HOC / headless | 025 自测 Q3 未答、Q4 漏典型问题、Q5 只答「UI 与逻辑分离」；补测能说出取舍与 Vue 映射 | 025 复习队列 + 026 | 部分掌握（11-30 补测） |
| 泛型组件推断与约束 | 026 首测漏约束作用、显式类型参数时机、`memo` 丢泛型；补测 0.8 | 026 复习队列 | 基本掌握（12-01 补测） |
| 多态组件 props 与 ref | 026 首测 `Omit` / `RefOf` 对，未答 `{ ref?: ... }` 与内部断言隔离；补测 0.95 | 026 复习队列 | 基本掌握（12-01 补测） |
| 判别联合的 never 穷尽检查 | 026 首测只答类型上的 `defaultValue?: never`，未答实现里的 `never` 赋值；补测 0.8 | 026 复习队列 | 基本掌握（12-01 补测） |
| 组件 API 的 Vue 对照 | 026 首测 Q5 0.35，Vue `generic` / `defineSlots` / `<component :is>` 未答；补测 0.9 | 026 复习队列 | 已纠正（12-01 补测） |
| 前端测试 | 028 完成 Vitest/RTL 基线、项目 A 5 条 + 项目 B 12 条测试；覆盖率为诊断 | 按用户要求不进入复习队列；需要时查文档 | 不纳入复习（12-03） |
| debounce / throttle / deferred 选型 | 029 首测场景未对应方案（0.7），补测 0.9；deferred 不 abort / 不减请求 | 029 复习队列 | 基本掌握（12-03） |
| AbortController 与 AbortError | 首测漏 signal 传递与错误类型；success 守卫原因补测答对 | 029 复习队列 | 已纠正（12-03 补测 1.0） |
| Effect 内同步 setState / 派生状态 | 029 lint 触发 set-state-in-effect，Compiler 跳过优化；重构为请求键 + render 派生 | 029 复习 + 030 复盘 | 已纠正（12-03，复述 0.85） |
| render 纯度 / commit 子阶段 | 030 A2 漏答「render 为什么必须纯」；只背流程；B 卷误答 passive 可中断 | 030 复习队列 12-05 | 已补（12-04 B 卷 A1 7/10）；commit 可中断性待自测 |
| 判别联合 + never 机制 | 030 A3 只答「编译期间发现」，缺互斥成员、数据随状态、`never` 赋值检查 | 030 复习队列 12-11 | 已掌握（12-04 B 卷 A3 10/10） |
| 嵌套不可变更新（复发） | 030 A4 写成 `{...a, b: {...c, d: 'd'}}`，展开错对象且缺层级 | 030 复习队列 12-19 | 已纠正（12-04 B 卷 A4 10/10） |
| ref.current 不是依赖（复发） | 030 B1 答「ref 引用稳定」；实际是 React 不追踪 ref.current 的读写 | 030 复习队列 12-19 | 已纠正（12-04 B 卷 B1 8/10） |
| React 19 ref callback cleanup（复发） | 030 B3 说成「自动返回 null」；返回 cleanup 后卸载调用 cleanup | 030 复习队列 12-19 | 已纠正（12-04 B 卷 B3 8/10） |
| lazy 命名导出（复发） | 030 C3 写成 `() => import(...).then(...)`，缺 `lazy()` | 030 复习队列 12-19 | 已纠正（12-04 热身答对） |
| Tabs a11y / 代码挑错 | 030 C1 只答 Tab 键与 tabindex；C3 挑错漏竞态与错误处理 | 代码挑错 030 复习队列 12-11；a11y 不复习（12-03 用户要求） | a11y 仅了解；代码挑错待复习（12-04） |
| Profiler / Compiler 边界 | 030 C3.4 未作答；Profiler 流程与 Compiler 后手写场景不熟 | 030 复习队列 12-11 | 部分补（12-04 B 卷 A1），待复查 |
| commit 可中断性 / passive 时机 | B 卷答「passive 可中断」 | commit 全程不可中断；`useEffect` 在 commit 后调度、通常绘制后执行；`useLayoutEffect` 在 layout 阶段、绘制前 | 030 复习队列 12-05 | Claude 代答（12-04），待自测 |
| Hook 链表错位（复发） | 030 B2 / B 卷仍说成「第 n 个 hook 对应第 n+1 个 fiber」 | 同一 fiber 的 memoizedState 链表按调用顺序存节点；条件调用导致第 n 个 hook 读写到别的节点，数量不匹配报错 | 030 复习队列 12-05 | 待复习（12-04） |
| useDeferredValue 边界 | B 卷只答「提升渲染性能」 | 并发调度、无固定延迟、可跳过中间值；不发起/取消请求，不能替代 AbortController | 030 复习队列 12-07 | 待复习（12-04） |
| useImperativeHandle deps | B 卷只答「是依赖数组」 | 省略每次重建；`[]` 只建一次会 stale；`[count]` 随 count 重建；createHandle 读到的响应式值都要写进 deps | 030 复习队列 12-07 | 待复习（12-04） |
| 多态内部断言隔离 | 030 C2 未答 | 公共签名泛型 + Omit；内部把 `as` 断言为 ElementType 且只留一处；type tests 锁 API | 030 复习队列 12-07 | 待复习（12-04） |
| fetch 错误处理（复发） | C3 / 030A 练习两次漏 `response.ok` / catch / AbortError | 4xx/5xx 仍 resolve；错误要 catch、finally 复位 loading、AbortError 忽略；cleanup abort 防竞态 | 030 复习队列 12-11 | 待复习（12-04） |
| 草稿 vs 确认值 | 043 检查点把「已提交关键词」误判为由输入框派生的值 | 提交快照与草稿是两个独立状态；要分享/刷新保留时权威移到 URL | 043 复习队列 + 12-10 热身 | 部分掌握（12-08 讲评） |
| useEffect 绘制前执行 | 043 热身未答出「交互触发的更新可能绘制前同步执行」 | 035 复习队列 12-10 复测 | 待补（12-08） |
| useFormStatus 机制 | 043 热身只答定义，未答「读最近祖先 form 的 context」 | 037 复习队列 12-10 复测 | 部分掌握（12-08） |
| Zustand 快照稳定性 | 044 自测 Q1 0.7：未答出渲染期 / commit 前双读 `getSnapshot` 的一致性检查导致无限循环 | 044 复习队列 12-11 + Day 049 | 待补（12-10） |
| persist 水合时序 | 044 自测 Q3 0.6：异步 storage 只说「先默认后更新」，未答闪烁与 `hasHydrated`；SSR 未答 mismatch 与 `skipHydration` | 044 复习队列 + 阶段 4 | 待补（12-10） |
| Zustand action 读写时机 | 044 检查点 B 0.6：把 `get()` 当成闭包快照；已讲评函数式 `set` 的原子性 | 044 复习队列 | 已纠正（12-10） |
| RTK / RTK Query | 用户明确只做了解：不手写、不进入复习；服务端状态改用 TanStack Query | 045 已由 Claude 代写并讲解实现与边界 | 不纳入复习（2026-12-11） |
| Jotai / XState | 用户明确只做了解：不手写、不进入复习；需要时再深入 | 046 mini-jotai 与 useReducer 状态机对照已讲解 | 不纳入复习（2026-12-11） |
| Zustand 持久化与 selector 粒度 | 047 自测 Q3/Q4 漏 `merge` 字段级校验；Q5 未答出 `find` 的 O(n) 成本；Q1 生命周期未落到 `filter` | 047 定向复测（12-12）已讲评；1/3/7/15 天复习队列 | 已复测通过，待间隔复习 |
| 状态管理选型与边界 | 048 自测 Q3/Q4/Q5 偏弱：Context/Zustand 只答「局部 vs 全局」、Jotai 漏答、迁移风险与防范混淆 | 048 定向复测（12-12）3/3；12-13/15/19/27 复习 | 已复测通过，R2/R3 需独立复述 |
| TanStack Query 缓存生命周期 | 049 热身 Q2 迁移防范仍缺；自测 S1 默认值答成 5s/3min（正确 0/5min）、场景未答；S2 对 `isPending` 与数据到达时机两次偏差 | 049 复习队列 12-14 起 + 050 mutation 实操 | 部分掌握（12-13） |
| TanStack Query 写操作与分页 | 050 自测 S1 把 query 默认重试答成 2（正确 3）；S2 未答「只 onSuccess、不 onError 回滚」的失败后果；S3 `mutate` / `mutateAsync` 差异不完整；S5 `maxPages` 未答 | 050 复习队列 12-15 起 + 051 预取/SSR | 部分掌握（12-14） |
| 预取 API 演进与失败处理 | 051 自测 Q3 0.6：只答「优先 queryClient.query、失败静默」，未答 `fetchQuery` / `ensureQueryData` / `prefetchQuery` 的取代关系；关键预取不能一律静默 | 051 复习队列 12-15 起 + 052 数据层 | 待补（12-14） |
| SSR 水合细节 | 051 自测 Q4 0.8：漏 `HydrationBoundary`、`dehydrate` 默认只带 successful query、序列化限制 | 051 复习队列 + 阶段 4 | 部分掌握（12-14） |
| SWR vs TanStack Query 选型 | 051 自测 Q5 0.6：把 SWR 简化为「只适合 Next.js」，忽略两者共同点与 Query 在 Next.js 的用法 | 051 复习队列 + 阶段 4 框架选型 | 待补（12-14） |
| 数据层错误分类与重试策略 | 052 首测 Q3 0.5：漏 `timeout` 可重试；把 4xx 业务错误 / mutation 不重试归因于职责划分；retry 层位置偏 | 052 复习队列 12-17 起 + 053 实时数据 | 已补测（12-16） |
| DTO 边界与运行时校验 | 052 首测 Q4 0.5：把校验放在 http client 层；漏 DTO/领域分离原因与 `as` 的运行时空洞 | 052 复习队列 | 已补测（12-16） |
| AbortSignal 组合与区分 | 052 首测 Q2 0.7：漏 `timeoutSignal.aborted` 优先判断与 `setTimeout` 不中断请求 | 052 复习队列 | 部分掌握（12-16） |
| Query signal 传递与取消 UI | 052 首测 Q5 未答；补测复述通过 | 052 复习队列 | 已补测（12-16，需间隔复测） |
| 实时数据与缓存同步（053） | 用户要求跳过闭卷自测；SSE / WebSocket 选型、重连 / Last-Event-ID、StrictMode / useEffectEvent 理论未验证 | 053 复习队列 12-23 起 + 054 项目 E | 待复习（12-22） |

## 诊断结果（Day 001 填写）

- 自评总分：基础 4 / Hooks 4 / Context 3 / 性能 3 / 现代 React 2 / 生态 2 / 原理 2
- 闭卷答题情况：基础 6.5/10；现代 React 1/10；原理 2.5/8；生态 0.5/2；总分约 10/30
- 主要弱项：并发与 React 19 新 API、Commit/Scheduler/Suspense 源码、生态选型；Effect 清理与 Context 细节
- 计划调整建议：阶段 1 基础部分适度提速，保留项目与测试；阶段 2–5 按计划；诊断错题进入复习队列

## 学习日志

| 日期 | 课时 | 主题 | 时长 | 备注 |
|---|---|---|---|---|
| 2026-11-15 | 001 | 诊断与环境搭建 | ~2h | 诊断约 10/30；React 19.3 + Vite 8 + TS 7 + oxlint；StrictMode 双调用、memo bailout 实验；lint/build 通过 |
| 2026-11-16 | 002 | Vue→React 心智模型 I：渲染与状态 | ~2h | 快照/批处理/不可变更新；Todo 实现；纠正 StrictMode 顺序与 render 次数误解；自测 8.5/10；build 通过 |
| 2026-11-17 | 003 | Vue→React 心智模型 II：组件、组合与生命周期 | ~2h | props/emit/slots/Context；Card + UserCard + ThemeBadge + Modal；纠正 Context 引用与 Hooks 顺序；自测 6.5/10；build 通过 |
| 2026-11-18 | 004 | React 19.3 全景与生态地图 | ~2h | 19.0–19.3 时间线；Actions/Activity/Compiler/RSC 速览；Activity 实验；个人知识地图；自测 7/10；build 通过 |
| 2026-11-20 | 005 | 工程基线：Vite + TS + oxlint + Prettier + DevTools | ~2h（跨 11-19/20） | 五层基线；strict/alias/env/scripts；修 ThemeBadge 旧 import；Highlight/Profiler；基线清单；自测 6/10；四项检查全绿 |
| 2026-11-20 | 006 | 阶段复盘与学习系统校准 | ~2h（跨两次） | 热身 3.8/5；知识地图 + 三条因果链；弱项 Top 5；节奏校准；验收复述通过（修正 Vue 粒度/React 无依赖追踪）；闭卷自测 3.6/5；Vite 工具分工、RSC 水合进复习队列；阶段 0 完成 |
| 2026-11-22 | 007 | JSX 深入与组件本质 | ~2h（跨 11-20/22） | JSX 编译产物（jsx/jsxs、自动运行时）、组件即函数、大小写/表达式/Fragment；6 组件 + JsxLab；两轮 review 修 key/age=0/checked/footer guard；自测 4.4/6；typecheck/lint/build 通过 |
| 2026-11-22 | 008 | Props、children 与组合 | ~1.5h | 三种插槽映射；Card/Modal/UserList/SlotLab；修 UserList key 归属 + Card 未使用；自测 3.6/5；直接调用组件函数、children 优化进复习队列 |
| 2026-11-22 | 009 | 渲染与提交：纯函数、StrictMode、快照 | ~2h | 日志实验：StrictMode render 双调用/commit 一次、挂载 setup→cleanup→setup、子先父后/cleanup 父先子后；children bailout 实证；ImpureDemo dev 2/+2 vs build 1/+1；SnapshotDemo 0/1/3；自测 4.5/6；commit 子阶段与批处理算术进复习 |
| 2026-11-22 | 010 | 条件渲染、列表、key 与事件 | ~2h | KeyLab index vs id 输入错位实证；ResetWithKey 受控 + key 重置；EventLab capture 外→里/bubble 里→外/stop/prevent；自测 4.5/5；index key 机制与事件委托位置进复习 |
| 2026-11-22 | 011 | 项目 A：笔记卡片列表 | ~2h | 独立工程 projects/note-cards；组件拆分/受控搜索/派生过滤/空状态/SCSS Modules；review 删除 useMemo、补 trim/计数/key；项目自测 5.1/6；受控/非受控进复习 |
| 2026-11-23 | 012 | 周复盘与自测（第 2 周） | ~2h | 到期复习 2.7/3（Vite 分工答对，RSC 水合仍不精确）；周测验 4.9/6（更新函数 1/4 复发、index key 表述修正）；项目 A self-review；选定过滤逻辑抽离；受控/Commit/事件委托等已掌握 |
| 2026-11-24 | 013 | useState 深入与不可变更新 | ~2h（跨 11-23/24） | LazyInit 双调用实测；mutation 延迟生效；CartDemo 增删改/派生总价；自测 3.4/5，Q2/Q3/Q4 补测通过；11-24 到期 003/009/010/004 处理；RSC 水合/index key 已答对 |
| 2026-11-24 | 014 | 批处理、更新函数、状态提升 | ~1.5h | BatchingLab（StrictMode 2/2/4/2）；TemperatureCalculator 受控 + 状态提升；自测 3.9/5，Q1/Q2 复述通过；批处理范围/flushSync 进复习 |
| 2026-11-25 | 015 | 表单：受控/非受控与 v-model 对比 | ~1.5h（跨 11-24/25） | 受控注册表单（对象 state、radio 组、派生 errors、noValidate）；非受控 FormData 登录；自测 3.5/6，Q2/Q3/Q4/Q5 补测通过；11-25 到期项顺延 11-26 |
| 2026-11-25 | 016 | useReducer 与状态机思维 | 另一台电脑完成 | 代码已提交（fix: 016 over），TaskReducerDemo/StatusMachineDemo 通过检查；progress 本次补记；自测/细节记录待同步 |
| 2026-11-25 | 017 | Context 与 provide/inject | ~1.5h | Theme/User Context（null 默认 + 抛错 hook、useMemo value）；Task state/dispatch 拆分实验（TaskList 重渲染、TaskAddButton 不重渲染）；自测 5.6/6；Vue provide/inject 对比需补 |
| 2026-11-26 | 018 | 项目 B（上）：任务管理面板 | ~2h | 独立工程 projects/task-board；状态分区、reducer+Context 拆分、组合筛选、派生统计、行内编辑；Provider/Composer 实验；自测 4.4/6；typecheck/lint/build 通过 |
| 2026-11-26 | 019 | useRef、DOM 与 useImperativeHandle | ~1h（暂停） | 热身 3.8/5；RefVsState/Focus/Measure 三个 demo；review 指出 render 读 ref、cleanup 未置 null；待 Media/Imperative/RefLab/自测/检查 |
| 2026-11-27 | 019 | useRef、DOM 与 useImperativeHandle（收尾） | ~1.5h | 热身 3.9/5；完成 Media/Imperative/FancyInput，媒体状态改事件驱动；自测 5.1/6；typecheck/lint/build 通过 |
| 2026-11-27 | 020 | useEffect 深入 I：依赖、清理、闭包、竞态 | ~2h | 热身 4.5/5；Deps/Closure/Race/Cleanup 四个 demo；修正 CleanupLab 漏 []；自测 5.3/6；typecheck/lint/build 通过 |
| 2026-11-28 | 021 | useEffect 深入 II：你可能不需要 Effect、useEffectEvent | ~1.5h | 热身 4.0/5；12 类坏 Effect 与替代；useEffectEvent 规则与实现；用户完成 DerivedLab，Claude 代写 Reset/Notify/EffectEventLab；自测 4.2/6，补测 2/2 通过；构建检查待确认 |
| 2026-11-29 | 022 | 自定义 Hook 设计与 VueUse 对比 | ~2h（跨 11-28/29） | 用户实现 useDebouncedValue / useDebouncedCallback / useLocalStorage / useFetch；Claude 修正 localStorage、扩展 useFetch、补 demo；自测 3.7/6，补测 2.5/3 通过；观察与构建检查待确认 |
| 2026-11-29 | 023 | Error Boundary、Suspense、lazy | ~1.5h | 用户实现 ErrorBoundary / BuggyCounter / EventErrorDemo + App 组合；review 修正 catch any / console.error；自测核心 3.5/5，补测 2.2/3 通过；重置语义待复习；观察与构建检查待确认 |
| 2026-11-30 | 024 | 项目 B（下）+ 周复盘 | ~2h | 持久化（惰性 init + Effect）、usePersistentReducer / useAutoFocus、lazy 统计面板 + 边界/重试；review 修 isTask 字段、storage key、retry；热身 3.65/5，自测 3.2/5，补测 1.7/2 通过；typecheck/lint/build 通过 |
| 2026-11-30 | 025 | 组件模式：compound/render props/HOC/headless | ~2h | Tabs（compound + 受控/非受控 + aria/键盘）、MouseTracker（Hook / render props / HOC 对比）；review 修 HOC 在 render 内创建、Effect 漏 []、aria 缺失、demo 隔离；热身 3.6/5，自测 2.5/5，补测 2.2/3 通过；typecheck/lint/build 通过 |
| 2026-12-01 | 026 | 组件 API 设计与 TS 泛型/多态组件 | ~2h | List<T> 泛型、Box 多态 as + ref、Alert 判别联合、type-tests 正负例、Day026Demo；review 修 List 非泛型/empty、Box Omit/ref 形状、类型测试假阳性；热身 3.95/5，自测 3.25/5，补测 3.45/3 通过；typecheck/lint/build 通过 |
| 2026-12-01 | 027 | 性能基础：memo/useMemo/useCallback/Profiler（进行中） | ~1h | RenderCountLab：plain / memo / 内联对象 / 稳定 children 四组对照 + useMemo/原始值两种修复；MemoCostLab：10 万条过滤约 4ms，稳定依赖只算一次，内联对象依赖每次重算；review 修 Effect 漏 `[]` 与 cleanup 复发；待 Callback/Context/Profiler/App/自测 |
| 2026-12-02 | 027 | 性能基础：memo/useMemo/useCallback/Profiler（收尾） | ~1.5h | CallbackLab（内联 / useCallback / stale closure）、ContextMemoLab（消费者穿透 memo / 非消费者跳过）、ProfilerLab（Claude 代做并讲评）、Day027Demo + App 整理；热身 4.4/5，自测 3.3/5，补测 2.85/3 通过；typecheck/lint/build 通过 |
| 2026-12-03 | 028 | 测试入门：Vitest + RTL | ~2h（跨 12-02/03） | 项目 A/B 配置 Vitest 5 + RTL；NoteBoard 5 条集成测试（TagFilter 改 button + aria-pressed）；taskReducer 7 条 + usePersistentReducer 4 条；coverage 96.96% / 78.94%；test/typecheck/lint/build 通过；用户要求测试内容不进复习队列 |
| 2026-12-03 | 029 | 项目 C：搜索、防抖、取消请求与测试 | ~2h | 热身 2.55/4；实现 useUserSearch（idle/loading/success/error、abort + 双守卫、retry）；lint set-state-in-effect → 请求键 + render 派生重构；自测 3.65/5，补测 1.9/2；typecheck/lint/build 通过；测试按约定不进复习 |
| 2026-12-03 | 030 | 阶段 1 复盘与闭卷测验（进行中） | ~1h | 热身 2.9/4；首测 74.9/100（A 32.5 / B 21.25 / C 21.1），未达 80；缺口：render 纯度、never、嵌套不可变、ref.current/ref cleanup、Tabs a11y、lazy 命名导出、代码挑错、C3.4 未答；安排 030A 补强 + B 卷重测 |
| 2026-12-04 | 030 | 阶段 1 复盘与闭卷测验（完成） | ~2.5h（跨 12-03/04） | 030A 补强：render 纯度 / 判别联合 + never / 嵌套不可变 / ref cleanup / 代码挑错；B 卷 A/B 部分 58.5/70（83.6%）；C 部分按失分点定向补测，8 题由 Claude 代答（用户确认直接过）；a11y / 测试不纳入复习；阶段 1 完成 24/24，进入阶段 2 |
| 2026-12-04 | 031 | 并发渲染心智模型 | 未计时 | 搜索时间线与双缓冲复述通过，闭卷三题核心正确。同步过滤变体经讲评，防抖减少执行次数，索引或 Worker 可降低主线程阻塞。 |
| 2026-12-04 | 032 | useTransition / startTransition | 未计时 | 搜索对照观察到输入先提交且 memo(Result) 跳过渲染。Tab 对照观察到普通更新显示 fallback，Transition 保留概览并显示 pending。自测第 2 题补充独立 API 用法后由用户确认完成。 |
| 2026-12-04 | 033 | useDeferredValue | 未计时 | 完成大列表对照，Profiler 录制显示紧急提交时 memo(Result) 跳过渲染。闭卷自测通过，API 选型经讲评。当前终端缺少 npm，静态检查和构建待验证。 |
| 2026-12-04 | 034 | useSyncExternalStore | 未计时 | 完成数字和对象快照版本，两个消费者共享计数，重挂载后读到最新值。闭卷自测三题通过。清理逻辑经代码审查，订阅数量未单独确认。 |
| 2026-12-05 | 035 | Effect 全家桶与并发下的副作用 | 未计时 | 完成浮层对照并报告观察到闪烁，闭卷三题通过。讲评订正向下定位公式与重复对照的初始状态。 |
| 2026-12-05 | 036 | 大列表与图表切换性能实验 | 未计时 | 用户要求跳过重复实测。复用 032、033 列表录制，完成图表迁移题与讲评，区分 React 渲染耗时、输入到绘制的延迟和同步计算瓶颈。 |
| 2026-12-05 | 037 | Actions、useActionState、useFormStatus | 未计时 | 完成昵称保存示例和受控草稿练习。闭卷前三题正确，渐进增强经讲评。初版构建通过，受控版由用户确认可用并经代码审查。 |
| 2026-12-05 | 038 | useOptimistic 乐观更新 | 未计时 | 完成点赞成功与失败路径。Profiler 确认清除旧错误与乐观反馈同次提交，随后记录两条提交。讲评了 await 后 setter 标记、收尾和评论删除回滚。 |
| 2026-12-06 | 039–042 | Suspense、Activity、Compiler 与评论流 | 未计时 | 复用 Promise 并接入错误边界。验证 Activity 保留草稿、隐藏清理 Effect，以及使用 Transition 触发动画。完成 Compiler 开关对照和评论提交、失败回滚与重试讲评。 |
| 2026-12-07 | 039–042 | 定向补课 | 未计时 | 订单重试对照、评论加载恢复和草稿竞态验证通过。定向自测已讲评。Activity 日志实测按要求跳过，方向动画、Fragment ref 和 Compiler 标记核对移入后续复习。 |
| 2026-12-08 | 043 | 状态分类与选型决策树 | ~2h | 热身 2.1/4（lazy 恢复、useEffect 绘制前、useFormStatus 机制）；七类状态 + 决策树；检查点 3.4/5（「已提交关键词」误判为派生）；决策图/双场景迁移表由 Claude 起草、用户审阅确认；自测 2.6/3；043 完成 |
| 2026-12-10 | 044 | Zustand 深入 | ~2h（跨 12-09/10） | 热身 3.25/4；检查点 1.3/2；selector 切片 / useShallow / persist 版本迁移；购物车 + 主题 + 渲染实验；typecheck/build 通过（lint 仅故意 ref 警告）；UI 由 Claude 代补、用户验收通过；自测 2.1/3；044 完成 |
| 2026-12-11 | 045 | Redux Toolkit 与 RTK Query 概览（了解级） | ~2h（跨 12-10/11） | 热身 3.95/5；RTK slice / thunk / RTK Query 代码由 Claude 代写；typecheck/lint/build 通过（day045 0 warnings）；自测三题由 Claude 讲解、用户确认；按用户要求不进入复习队列 |
| 2026-12-11 | 046 | Jotai、原子化状态与 XState 概览（了解级） | ~1.5h | 热身 2.2/3；mini-jotai（atom 级订阅 / 依赖图）+ JotaiLab + useReducer 上传状态机与 XState v5 对照；代码由 Claude 代写；typecheck/lint/build 通过（day046 0 warnings）；按用户要求不进入复习队列 |
| 2026-12-12 | 047 | 项目 B 状态重构实战 | ~2h（跨 12-11/12） | 热身 1.85/3，自测 3.6/5，定向复测 2/2；抽出 taskReducer（8 条测试通过）；Zustand store + persist（legacyAwareStorage / version 2 / migrate / merge / partialize）；Context/Provider 移除；TaskItem 改 memo + id selector；手动验收旧数据迁移与「前进」渲染日志通过；typecheck/test/build 通过 |
| 2026-12-12 | 048 | 周复盘：状态管理选型报告 | ~2h | 热身 2.3/3；检查点 2.5/3；Admin 场景 21 个状态清单 + 推荐栈 + 10 条反模式 + 迁移/风险/团队规范 + 8 个面试速答 + Vue/Pinia 对照；报告由 Claude 起草、用户审阅确认；自测 2.75/5，定向复测 3/3；048 完成 |
| 2026-12-13 | 049 | TanStack Query I：缓存生命周期 | ~2h | 热身 2.05/3（迁移防范、isPending 语义）；缓存模型 queryKey→Query→observer、status/fetchStatus、staleTime/gcTime、queryKey 设计；CacheLifecycleLab 实现去重/挂载卸载/staleTime/gcTime/筛选 key/placeholderData/retry；review 修 render 内 new QueryClient、done option 值重复、gcTime 默认 0、M4 未接线；自测 3.9/5；typecheck/lint 通过（day049 0 警告） |
| 2026-12-14 | 050 | TanStack Query II：Mutation、乐观更新、无限滚动 | ~2h | 热身 2.3/3（049 默认值与 isPending、022 Query 职责）；mutation 生命周期/写后同步、乐观五步、useInfiniteQuery 游标分页；MutationLab 增删改 + 失败回滚，InfiniteLab 加载更多；review 修 disabled 逻辑、onSettled 清空草稿、setQueriesData→setQueryData；自测 3.4/5；typecheck/lint/build 通过 |
| 2026-12-14 | 051 | TanStack Query III：SSR、预取与 SWR 对比 | ~2h | 热身 2.4/3（049 Q3、050 mutation/乐观更新复盘）；依赖查询 enabled 禁用态、useQueries 并行、5.108 queryClient.query 预取与 API 演进、SSR dehydrate/HydrationBoundary；DependentLab / PrefetchLab / HydrationLab 实现与 review；自测 3.8/5（预取 API 演进与 SWR 选型待补）；typecheck/lint/build 通过 |
| 2026-12-16 | 052 | 数据层架构：API Client、DTO、错误与取消 | ~2h（跨 12-15/16） | 热身 1.6/3（fetch 4xx / AbortError 混淆）；分层、AbortSignal.any + timeout、错误分类、DTO 校验映射、queryOptions/retry；代码由 Claude 代写（errors/client/tasks/http/queryOptions/TaskLab）；8 种 mock 场景实验通过；首测 2.4/5，补测 3/3 通过；typecheck/lint/build 通过 |
| 2026-12-22 | 053 | 实时数据：WebSocket/SSE 与缓存同步 | ~2h（跨 12-16~18，12-22 收尾） | 热身 1.8/3（fetch 错误分类、invalidate/setQueryData、Effect 清理）；SSE 选型、setQueryData 补丁 vs invalidate、重连 / Last-Event-ID / 轮询兜底；mockRealtime + MockEventSource + useRealtimeTasks + RealtimeLab；修复 useEffect 依赖、MessageEvent 类型、prev 保护、updatedAt 防旧、taskKeys 单复数前缀；实验确认通过；用户要求跳过闭卷自测；typecheck/lint/build 通过 |
| 2026-12-22 | 054 | 项目 E：Dashboard 数据层 + 周复盘 | — | 热身约 2/3；Codex 代实现筛选、分页与乐观切换；末页提交成功后 replace 到第 2 页，失败恢复第 3 页和总数；浏览器验收和 typecheck/lint/build 通过；自测约 3/4，定向补测 2/2，用户确认结课 |
| 2026-12-22 | 055 | React Router 数据路由 | 12-20 至 2026-12-22 | 自测约 4/5，定向补测通过；用户委托 Codex 实现任务面板，浏览器验收通过；typecheck/lint/build 通过，统计页按需加载 |
| 2026-12-24 | 057 | 表单工程：React Hook Form + Zod | 12-23 至 12-24 | Codex 提供脚手架，用户完成核心实现；生产构建浏览器验收通过，覆盖逐步校验、切步保留值、默认角色提交和邮箱占用回退聚焦；首测约 4/5，补测 2/2，用户确认结课 |
