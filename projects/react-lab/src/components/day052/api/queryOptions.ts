import { queryOptions } from '@tanstack/react-query'
import { isApiError } from './errors'
import { tasksApi } from './http'
import type { TaskFilter } from './tasks'

export const taskKeys = {
  all: ['tasks'] as const,
  lists: () => [...taskKeys.all, 'list'] as const,
  list: (filter: TaskFilter) => [...taskKeys.lists(), filter] as const,
  detail: (id: string) => [...taskKeys.all, 'detail', id] as const,
}

// 只重试可重试错误；failureCount 从 0 开始，< 2 表示最多重试 2 次（共 3 次请求）。
export function retryPolicy(failureCount: number, error: unknown) {
  return isApiError(error) && error.retryable && failureCount < 2
}

export const taskQueries = {
  list: (filter: TaskFilter) =>
    queryOptions({
      queryKey: taskKeys.list(filter),
      queryFn: ({ signal }) => tasksApi.list(filter, signal),
      staleTime: 30_000,
      retry: retryPolicy,
    }),

  detail: (id: string) =>
    queryOptions({
      queryKey: taskKeys.detail(id),
      queryFn: ({ signal }) => tasksApi.detail(id, signal),
      staleTime: 30_000,
      retry: retryPolicy,
    }),
}
