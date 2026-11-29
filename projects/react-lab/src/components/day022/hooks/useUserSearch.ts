import { searchUsers, type User } from '../api/mockApi'
import { useDebouncedValue } from './useDebouncedValue'
import { useFetch } from './useFetch'

/**
 * 组合示例：useState（调用方）+ useDebouncedValue + useFetch
 * 三个 Hook 各管一件事，调用方只关心 query。
 */
export function useUserSearch(query: string) {
  const debouncedQuery = useDebouncedValue(query, 300)
  const result = useFetch<User[]>(`search:${debouncedQuery}`, (signal) =>
    searchUsers(debouncedQuery, signal),
  )

  return { debouncedQuery, ...result }
}
