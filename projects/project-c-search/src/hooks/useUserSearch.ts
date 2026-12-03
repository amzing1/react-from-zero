import { useState } from 'react'
import type { SearchState } from '@/types'
import { useDebouncedValue } from './useDebouncedValue'

export interface UserSearchResult {
  state: SearchState
  debouncedQuery: string
  retry: () => void
  simulateError: boolean
  setSimulateError: (value: boolean) => void
}

/**
 * 任务 2：把这里补成完整的搜索数据流。
 *
 * 要求：
 * 1. debouncedQuery 长度 < 2 时回到 idle
 * 2. 每次请求创建 AbortController，cleanup 时 abort
 * 3. loading / success / error 用 SearchState 判别联合表达
 * 4. AbortError 不写入 state；过期响应不覆盖新结果
 * 5. retry 通过递增 attempt 触发重跑；simulateError 变化也重跑
 */
export function useUserSearch(query: string): UserSearchResult {
  const debouncedQuery = useDebouncedValue(query.trim(), 300)
  const [state] = useState<SearchState>({ status: 'idle' })
  const [simulateError, setSimulateError] = useState(false)

  // TODO(029): 在这里实现 effect + fetch + AbortController + retry。
  // 现阶段返回 idle，App 可以运行但不会真正搜索。

  return {
    state,
    debouncedQuery,
    retry: () => undefined,
    simulateError,
    setSimulateError,
  }
}
