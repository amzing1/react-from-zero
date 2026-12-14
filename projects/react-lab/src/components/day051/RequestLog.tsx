import { useSyncExternalStore } from 'react'
import { getRequestLogSnapshot, subscribeRequestLog } from './api'

const RequestLog = () => {
  const entries = useSyncExternalStore(subscribeRequestLog, getRequestLogSnapshot)
  const recent = entries.slice(-12).reverse()

  return (
    <div>
      <h3>请求日志（最近 12 条）</h3>
      {recent.length === 0 ? (
        <p>暂无请求</p>
      ) : (
        <ol>
          {recent.map((entry) => (
            <li key={entry.id}>
              #{entry.id} [{entry.kind}] {entry.label} ·{' '}
              {entry.outcome ?? '进行中'}
              {entry.finishedAt ? ` · ${entry.finishedAt - entry.startedAt}ms` : ''}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

export default RequestLog
