# 项目 C · 用户目录搜索

阶段 1 的第三个项目，目标是把「同步过滤」升级成真实数据流：

- 输入防抖（300ms）
- 请求取消（AbortController）与竞态处理
- `idle / loading / success / empty / error` 状态机
- 失败重试、模拟错误、加载骨架
- 可访问性：搜索框 label、`role="status"` / `role="alert"`、清空按钮

## 运行

```bash
pnpm install
pnpm dev
```

本地 mock API 由 `vite.config.ts` 里的插件提供：

- `GET /api/users?q=london`
- `GET /api/users?q=ada&fail=1` 模拟 500
- 短 query 故意更慢（1 字符 900ms / 2 字符 600ms / 3+ 字符 300ms），便于观察竞态

## 验收标准

- [ ] 输入至少 2 个字符才开始搜索；清空或过短回到 idle
- [ ] 防抖生效：连续输入只发最后一次请求
- [ ] 快速改词时旧请求被 abort，旧响应不覆盖新结果
- [ ] loading 显示骨架屏；error 显示消息与重试；空结果显示空状态
- [ ] 勾选「模拟服务错误」进入错误态，取消或重试可恢复
- [ ] `pnpm typecheck` / `pnpm lint` / `pnpm build` 通过
- [ ] 能解释 `useEffect` 清理、AbortController、`AbortError` 与竞态

## 目录

```text
src/
  api/searchUsers.ts        # fetch + AbortSignal + ApiError
  components/               # SearchBar / SearchResults / UserList / UserCard / SkeletonList
  data/users.ts             # mock 用户数据（也被 vite.config 的 mock API 使用）
  hooks/useDebouncedValue.ts
  hooks/useUserSearch.ts    # 任务 2：实现搜索数据流
  types.ts                  # User / SearchResponse / SearchState 判别联合
```
