import { useEffect, useState } from 'react'
import { isAbortError, searchUsers } from '@/api/searchUsers'
import type { SearchState } from '@/types'
import { useDebouncedValue } from './useDebouncedValue'

export interface UserSearchResult {
  state: SearchState
  debouncedQuery: string
  retry: () => void
  simulateError: boolean
  setSimulateError: (value: boolean) => void
}

type ResultState = Extract<SearchState, { status: 'success' | 'error' }>

interface StoredResult {
  query: string
  attempt: number
  simulateError: boolean
  state: ResultState
}

/**
 * 搜索数据流：
 * - Effect 只负责请求（外部系统），在异步回调里写入结果
 * - 可见状态（idle / loading / success / error）在 render 时派生
 * - 结果带请求键（query + attempt + simulateError），键不匹配即 loading
 */
export function useUserSearch(query: string): UserSearchResult {
  const debouncedQuery = useDebouncedValue(query.trim(), 300)
  const [result, setResult] = useState<StoredResult | null>(null)
  const [simulateError, setSimulateError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (debouncedQuery.length < 2) {
      return
    }

    const controller = new AbortController()
    const key = { query: debouncedQuery, attempt, simulateError }

    searchUsers(key.query, controller.signal, { fail: key.simulateError })
      .then((response) => {
        if (controller.signal.aborted) {
          return
        }
        setResult({
          ...key,
          state: {
            status: 'success',
            query: key.query,
            users: response.items,
          },
        })
      })
      .catch((error: unknown) => {
        if (isAbortError(error) || controller.signal.aborted) {
          return
        }
        setResult({
          ...key,
          state: {
            status: 'error',
            query: key.query,
            message: error instanceof Error ? error.message : '搜索失败',
          },
        })
      })

    return () => {
      controller.abort()
    }
  }, [debouncedQuery, attempt, simulateError])

  const state: SearchState =
    debouncedQuery.length < 2
      ? { status: 'idle' }
      : result &&
          result.query === debouncedQuery &&
          result.attempt === attempt &&
          result.simulateError === simulateError
        ? result.state
        : { status: 'loading', query: debouncedQuery }

  return {
    state,
    debouncedQuery,
    retry: () => setAttempt((value) => value + 1),
    simulateError,
    setSimulateError,
  }
}
