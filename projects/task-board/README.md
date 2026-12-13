# 项目 B · 任务管理面板

> 对应课时：018（上）· 024（下）· 047（状态库重构）
> 技术栈：Vite + React 19 + TypeScript（样式与测试后续补）

## 目标

018 用 `useReducer` + Context 完成带增删改查、组合筛选的任务面板；047 已重构为 Zustand + persist。练习：

- 状态分区：任务数据 / 筛选 UI / 表单草稿 / 派生值各放哪里
- 判别联合 action 与不可变更新
- Zustand selector 切片、`memo` + id selector 的渲染粒度
- persist 的 schema 迁移、坏数据校验与回退
- 派生数据（过滤结果、计数、空状态）在 render 计算

## 运行

```bash
cd projects/task-board
pnpm install
pnpm dev
```

检查：

```bash
pnpm typecheck && pnpm lint && pnpm build
```

## 已实现（018）

- 新建任务：标题必填，描述 / 优先级 / 截止日期可选
- 编辑：标题、描述、优先级、截止日期；行内编辑，可取消
- 删除、状态前进（todo → doing → done，done 不可再前进）
- 组合筛选：关键词（标题 + 描述，忽略大小写）+ 状态 + 优先级；支持清除
- 统计：各状态数量 + 显示 X / 共 Y
- 两种空状态：无任务 / 筛选无结果

## 已实现（024）

- **持久化**：`usePersistentReducer`（惰性初始化读 + Effect 写）；`taskStorage` 提供 `STORAGE_KEY`、`isTask` 全字段校验、`parseTasks`
- **坏数据兜底**：非法 JSON / 非数组 / 字段缺失 → 回退 seed，不白屏
- **自动聚焦**：`useAutoFocus` 用于 `TaskForm` 标题输入（新增与编辑）
- **懒加载**：`StatusSummary` 模块顶层 `lazy`（500ms 人为延迟）；`ErrorBoundary` 外层 + `Suspense` 内层，错误态可 reset
- **已知边界**：chunk 加载失败时 `reset()` 无效（lazy 缓存 rejection），需刷新或 `lazyWithRetry`

## 已实现（047：Zustand 重构）

- **store**：`taskStore.ts` 用 `create` + `persist`；state 只保留 `tasks`，四个 action 委托纯 `taskReducer`。
- **持久化**：`legacyAwareStorage` 把旧版裸数组归一化为 `{ state: { tasks }, version: 0 }`；`version: 2` + `migrate` + `merge` + `partialize`；`merge` 用 `parseTasks` 做字段级校验，坏数据回退 seed。
- **组件迁移**：删除 `TaskContext` / `TaskProvider`；`TaskBoard` 订阅 `tasks`；`TaskComposer` / `TaskAction` 只订阅 actions；`TaskList` 只传 `taskId`；`TaskItem` 用 `memo` + id selector。
- **渲染验收**：点「前进」时只有目标 `TaskItem` 重渲染，其他 item 与 `TaskComposer` 不打印。
- **检查**：`pnpm typecheck` / `pnpm lint` / `pnpm test:run`（8 条）/ `pnpm build` 通过（2026-12-12）。

### 渲染对比（047）

| 操作 | 重构前（Context + useReducer） | 重构后（Zustand + selector + memo） |
|---|---|---|
| 前进一个任务 | `TaskBoard` + `TaskList` + **全部** `TaskItem` / `TaskAction` | `TaskBoard` + `TaskList` + **仅目标** `TaskItem` / `TaskAction`；`TaskComposer` 不渲染 |
| 编辑保存 | 全部 `TaskItem` | 仅目标 `TaskItem` |
| 输入筛选关键词 | `TaskBoard` + `TaskList` + 可见 `TaskItem` | 同样只影响面板；store 不参与，任务订阅者不因筛选被通知 |

## 关键设计决策

| 状态 | 位置 | 理由 |
|---|---|---|
| `tasks` | Zustand `taskStore` | 跨组件共享、多个事件修改、需持久化、单一权威 |
| `filter` | `TaskBoard` 本地 `useState` | 只服务面板 UI，离开即重置；放入 store 会让每次输入通知全体订阅者 |
| 表单草稿 | `TaskForm` 本地 state | 编辑事务化：保存时一次提交，取消即丢弃 |
| 派生值 | render | 过滤结果、计数存 state 会与 `tasks` 不同步 |

- **store 与 reducer 分离**：`taskReducer.ts` 仍是纯函数；store action 只负责构造 action 并 `set`；reducer 返回同数组时 `set` 返回原 state，避免无意义通知。
- **selector 粒度**：`TaskBoard` 订阅 `tasks`；`TaskItem` 用 `memo` + `s.tasks.find((t) => t.id === taskId)`。selector 挡 store 通知，`memo` 挡父级传播，两者缺一不可。
- **actions 只创建一次**：`TaskComposer` / `TaskAction` 只订阅 action，不订阅值，任务变化不触发它们重渲染。
- **持久化迁移**：`legacyAwareStorage` 处理旧版裸数组；`migrate` 转 schema；`merge` 校验字段并保留 actions；`partialize` 只存 `tasks`。
- **Action 语义**：
  - `CREATE_TASK` 携带完整 `task`（`id` / `createdAt` 在事件处理生成，reducer 保持纯）
  - `UPDATE_TASK` 使用 `changes: TaskPatch`，避免整个 action 展开进 task
  - 未命中 / done 再前进时返回原引用，避免无意义重渲染
- **表单**：新增与编辑共用 `TaskForm`（判别联合 props）；`useId` 生成 label/radio 的 id；提交 `preventDefault` + trim 校验 + `dueDate` 空串归一为 `null`。

## 目录结构

```
src/
  features/task/
    types.ts               # 实体、过滤器、判别联合 action
    taskSelectors.ts       # selectVisibleTasks / countByStatus（纯函数）
    taskReducer.ts         # 纯 reducer + nextStatus（8 条测试）
    taskStore.ts           # Zustand store + persist + legacyAwareStorage
    TaskComposer.tsx       # 只订阅 addTask 的创建入口（render 日志）
    TaskBoard.tsx          # 订阅 tasks；本地 filter；派生可见列表与计数
    TaskToolbar.tsx        # 搜索 + 状态 + 优先级 + 清除
    TaskList.tsx           # 只向 TaskItem 传 taskId
    TaskItem.tsx           # memo + 按 id selector
    TaskAction.tsx         # 只订阅 actions；行内编辑本地 state
    TaskForm.tsx           # add / edit 共用，受控草稿
    StatusSummary.tsx      # 状态计数 + 显示 X / 共 Y
    TaskLab.tsx            # 组合根（无 Provider）
    taskStorage.ts         # STORAGE_KEY / isTask / parseTasks
    data/seedTasks.ts
  hooks/
    useAutoFocus.ts        # 挂载后聚焦
  components/
    ErrorBoundary.tsx      # 类组件错误边界
  App.tsx / main.tsx / index.css
```

## 验收清单

- [x] `pnpm typecheck` / `pnpm lint` / `pnpm build` 通过（2026-11-26）
- [x] 新建、编辑（含截止日期）、删除、状态前进均正确
- [x] 搜索 + 状态 + 优先级可组合；清除筛选恢复全部
- [x] 无任务 / 筛选无结果两种空状态正确
- [x] 编辑可取消，取消后任务不变
- [x] 任务变化时「前进」仅目标 `TaskItem` 打印，`TaskComposer` 不打印（2026-12-12）
- [x] 刷新页面任务保留；坏数据回退 seed，不白屏（代码检查通过）
- [x] 新增 / 编辑表单打开时标题输入框自动聚焦
- [x] 统计面板懒加载：加载态 → 内容；错误态可 reset
- [x] `pnpm typecheck` / `pnpm lint` / `pnpm build` 通过（2026-11-30）
- [x] 旧 localStorage 裸数组迁移到 `{ state: { tasks }, version: 2 }`；非法 JSON / 字段缺失回退 seed（2026-12-12）
- [x] `pnpm typecheck` / `pnpm lint` / `pnpm test:run`（8 条）/ `pnpm build` 通过（2026-12-12）

## 已知问题与后续

- 024 收尾：Suspense fallback 仍是纯文本（未做骨架屏）；`loadTasks` / `saveTasks` 死代码待清理
- 047：已完成 Zustand 重构与 persist 迁移；RTK 仅做对照，不引入。
- 028：补 Vitest + RTL，优先测 `taskSelectors` 与 reducer
- 样式：目前仅基础 `index.css`，后续用 CSS Modules 或 Tailwind（二选一）
- 数据为本地 seed，异步请求在 029 之后引入

## 迁移说明

- 代码由 `react-lab/src/components/day018/` 等价迁入，仅调整目录；两者如并存，请以本目录为准
- 047：任务数据从 Context + `useReducer` 迁到 Zustand；`TaskContext` / `TaskProvider` / `usePersistentReducer` 已移除；旧 localStorage 裸数组由 `legacyAwareStorage` 迁移到 `{ state: { tasks }, version: 2 }`
