# 阶段 2 · 039–042 定向补课

> 第 7 周 · 2026-12-07 · 120 分钟。课时进度见 `progress.md`。

前一轮四课以最小实验为主。这一节补课程表里尚未展开的用法，并验证代码 review 留下的边界场景。

## 今日目标

- 能解释 Promise、错误边界和评论草稿各自的生命周期。
- 能用运行记录验证 Activity 的 Effect 时机，以及 Compiler 是否优化了目标组件。

## 检索热身（10 分钟）

- 评论临时项已经出现，服务端也返回成功，但代码漏了更新正式列表。Action 结束后页面会怎样？
- 订单首次读取失败后，只重置 Error Boundary，继续传原 Promise。页面会怎样？
- 到期复习（034）：外部 store 原地修改对象快照，和每次读取都返回新对象，分别有什么风险？

## 核心概念（35 分钟，穿插在下表）

- 读取由渲染触发，资源由渲染外管理。同一轮读取复用 Promise，重试时同时考虑资源更新和边界恢复。Vue 对照：从 async setup 与 Suspense 的等待模型出发，再区分 React 通过 `use` 读取已有资源的方式。
- Activity 把界面可见性、组件状态和 Effect 生命周期拆开。对照 Vue 的 `v-show` 和 `KeepAlive`，分别预测 DOM、草稿和订阅。
- Compiler 通过构建时分析自动做 memoization。对照 Vue 模板编译的静态提升与更新提示，分别观察优化作用的位置。
- 面试追问：为什么换了 Promise 仍需恢复错误边界？如何证明一次跳过渲染来自 Compiler？

## 概念与动手（35 + 55 分钟）

| 时间 | 主题 | 练习与验收 |
|---|---|---|
| 20 分钟 | 039 · use 与 Suspense | 在现有 UseLab 增加条件读取 Context。区分切换订单、刷新同一订单和失败后重试，验证何时复用 Promise，何时更换 Promise 并重置错误边界。 |
| 25 分钟 | 040 · Activity 与 ViewTransition | 验证初始隐藏内容的预渲染和 Effect 时机。按切换方向定制一次动画，核对 addTransitionType 与 Fragment ref 的导出和类型后各看一个最小用例。 |
| 20 分钟 | 041 · Compiler | 用现有搜索实验定位目标组件是否经过编译。演练局部启用或跳过，讲清迁移验证和保留现有手写 memo 的依据。 |
| 25 分钟 | 042 · 评论流 | 用 Suspense 与错误边界补评论初次读取的加载和恢复。复现发送过程中编辑草稿被清空，修复后连走失败重试与成功提交。讨论多次提交时如何归属草稿和结果。 |

## 闭卷自测（10 分钟）

1. 同一订单重试与切换订单分别怎样管理资源与边界？
2. 初始隐藏、显示、再隐藏，Activity 中的渲染、订阅与草稿分别怎样变化？
3. 发送 A 后继续编辑 B，如何保证 A 成功时 B 仍留在输入框？

## 总结与复习卡（10 分钟）

记录实测现象、尚存疑问和一句话总结。以上三题根据讲评结果整理为 1/3/7/15 天复习卡。补课结束后接 043。

## 完成标准

- [ ] 四项练习均能运行，并记录表中要求的观察或核对结果。
- [ ] 三道闭卷题能解释现象并给出处理方案。
- [ ] 经确认后更新学习日志、复习队列和实际发现的薄弱点。

## 官方资料

- [use](https://react.dev/reference/react/use)
- [Activity](https://react.dev/reference/react/Activity)
- [React Compiler](https://react.dev/learn/react-compiler/introduction)
- [useOptimistic](https://react.dev/reference/react/useOptimistic)
