import type { SearchState } from '@/types'
import { SkeletonList } from './SkeletonList'
import { UserList } from './UserList'

interface Props {
  state: SearchState
  onRetry: () => void
}

export function SearchResults({ state, onRetry }: Props) {
  switch (state.status) {
    case 'idle':
      return (
        <div className="status status--idle">
          <p>输入至少 2 个字符开始搜索。</p>
          <p className="status__hint">
            试试 <code>london</code>、<code>react</code> 或{' '}
            <code>security</code>。
          </p>
        </div>
      )
    case 'loading':
      return (
        <div className="status status--loading">
          <SkeletonList />
        </div>
      )
    case 'error':
      return (
        <div className="status status--error" role="alert">
          <p>{state.message}</p>
          <button type="button" onClick={onRetry}>
            重试
          </button>
        </div>
      )
    case 'success':
      if (state.users.length === 0) {
        return (
          <div className="status status--empty">
            <p>没有找到与 “{state.query}” 匹配的用户。</p>
            <p className="status__hint">试试更短的关键词，或检查拼写。</p>
          </div>
        )
      }
      return (
        <section className="results" aria-label={`“${state.query}” 的搜索结果`}>
          <div className="results__meta">
            <span>找到 {state.users.length} 位用户</span>
            <span>关键词：{state.query}</span>
          </div>
          <UserList users={state.users} />
        </section>
      )
    default: {
      const exhaustive: never = state
      return exhaustive
    }
  }
}
