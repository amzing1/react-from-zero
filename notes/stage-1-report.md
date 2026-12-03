# 阶段 1 报告 · React 核心（007–029）

> 日期：2026-12-04 | 状态：通过
> 闭卷测验：A 卷 **74.9 / 100**；B 卷已答 A/B 部分 **58.5 / 70（83.6%）**；定向补测由用户确认直接过

## 一、测验分解

| 部分 | 得分 | 主要缺口 |
|---|---|---|
| A · 机制与状态（40） | 32.5 / 40 | render 纯度、判别联合 + `never`、嵌套不可变、`.lazy` |
| B · 副作用与 Hook（30） | 21.25 / 30 | ref.current 不是依赖、闭包三解法、ref cleanup、条件调用机制 |
| C · 组件设计与挑错（30） | 21.1 / 30 | Tabs a11y、lazy 命名导出、代码挑错、C3.4 未答 |

逐题得分：A1 9 / A2 8.5 / A3 7.5 / A4 7.5；B1 7 / B2 7.25 / B3 7；C1 6.8 / C2 8 / C3 6.3。

## 二、项目状态

- **项目 A · NoteBoard**：完成。受控搜索、派生过滤、空状态、稳定 key、SCSS Modules；028 集成测试 5 条。
- **项目 B · TaskBoard**：完成。reducer + Context 拆分、组合筛选、行内编辑、持久化与坏数据校验、lazy 统计面板 + 边界；028 测试 12 条。
- **项目 C · Search Lab**：完成。`SearchState` 判别联合、`useDebouncedValue`、请求键 + render 派生、AbortController + 双守卫、retry；029 三件套通过。
- **测试**：028 覆盖 A/B；按用户要求不进入复习队列；C 的最小测试未做。

## 三、强项

- 状态分区 / 所有权判据，能结合项目 B 举例
- 批处理范围、StrictMode 次数、flushSync 代价
- Context 基本机制（消费者独立调度、memo 挡不住）
- 组件模式与 TypeScript API（compound / 泛型 / 多态 / `ComponentProps`）
- 搜索数据流（状态机、abort、请求键派生、retry）
- 三个项目均有可运行产出与踩坑记录

## 四、弱项 Top 5

1. **render 纯度 / commit 子阶段**：能背流程，说不清「为什么必须纯」——重复执行、中断、丢弃、StrictMode 双调用
2. **判别联合 + `never`**：只答「编译期间发现」，缺成员互斥、数据随状态、`default` 里的 `never` 赋值检查
3. **嵌套不可变 + ref.current 依赖**：嵌套展开语法错误；ref 原因说成「引用稳定」
4. **React 19 ref callback cleanup + lazy 命名导出**：ref cleanup 说成「自动返回 null」；lazy 缺 `lazy()` 包裹
5. **Tabs a11y + 代码挑错**：只答 Tab 键与 tabindex；挑错漏 AbortController 竞态与错误处理
6. **Profiler / Compiler**：C3.4 未作答；Profiler 流程与 Compiler 后手写边界需要补

> 2026-12-03 用户要求：a11y 内容不进入复习队列与 B 卷（日常用组件库，知道概念即可）。Tabs a11y 不再列为补强项。

## 五、旧错复发清单

| 主题 | 首次纠正 | 030 表现 |
|---|---|---|
| 嵌套不可变更新 | 013（11-24） | 展开错对象、缺层级 |
| ref.current 不是依赖 | 019/020 | 说成「引用稳定」 |
| ref callback cleanup | 019（11-27） | 说成「自动返回 null」 |
| lazy 命名导出 | 023（11-29） | 缺 `lazy()` 包裹 |

> 这些是「会写但讲不准」的典型；补强以口述/默写为准，不只看代码。

## 六、补强与重测

### 030A 补强（45–60 min）

1. render 纯度与 commit：可重复 / 可中断 / 丢弃；StrictMode 双调用目的
2. 判别联合 + `never`：互斥成员、数据随状态、`default` 赋值检查
3. 嵌套不可变 + ref.current 不作依赖 + 闭包三解法（含 `useEffectEvent`）
4. React 19 ref callback cleanup + `useImperativeHandle` + Vue ref 映射
5. Tabs a11y（roving tabindex / 方向键 / roles / focus）+ lazy 命名导出
6. 代码挑错模板：cleanup / `response.ok` + catch / 防抖 / 派生 loading / 依赖；Profiler 与 Compiler 边界

### 重测

- **B 卷**：100 分，闭卷 45 min，目标 **≥ 80**
- 覆盖：A2/A3/A4、B1/B3、C1/C3 为主，穿插已掌握点抽查
- 通过后：`progress.md` 勾选 030，阶段 1 完成 24/24，进入阶段 2（031）

### 重测结果（2026-12-04）

- B 卷已答 A / B 部分：**58.5 / 70（83.6%）**
- C 部分不再整段重考；按失分点定向补测 8 题，由 Claude 代答（用户确认直接过）
- 判定：**通过**；阶段 1 完成 **24 / 24**
- 待复查：commit 可中断性、StrictMode 三目的、cleanup 时机、Hook 链表错位、`useDeferredValue`、`useImperativeHandle` deps、fetch 错误处理、多态内部断言隔离（已进入 030 复习队列）
- 说明：a11y 与测试按用户要求不进入复习队列；项目 A/B/C 的口述 review 以 028 测试与 029 收尾记录替代

## 七、阶段 2 预热（重测通过后再开始）

- 并发渲染心智模型：可中断渲染、优先级、双缓冲、时间切片
- `useTransition` / `startTransition`、`useDeferredValue`
- `useSyncExternalStore`、Effect 全家桶在并发下的行为
- 为 037–042 的 Actions / `useOptimistic` / `use()` / Activity / Compiler 做预热

> 结论：阶段 1 的「用」基本过关，短板集中在「讲清机制」与旧错复发。030A 只补这些点，不扩大范围。
