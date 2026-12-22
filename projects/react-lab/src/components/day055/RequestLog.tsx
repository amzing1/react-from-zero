import { useSyncExternalStore } from 'react'
import { getLogSnapshot, subscribeLog } from './api'

const RequestLog = () => {
  const entries = useSyncExternalStore(subscribeLog, getLogSnapshot)
  const base = entries[0]?.startedAt ?? 0

  return (
    <section style={{ marginTop: 24, fontSize: 12 }}>
      <h3>请求日志（最近 40 条）</h3>
      {entries.length === 0 ? (
        <p>暂无请求</p>
      ) : (
        <ol>
          {entries.map((entry) => (
            <li key={entry.id}>
              +{entry.startedAt - base}ms [{entry.name}] {entry.outcome ?? '进行中'}
              {entry.finishedAt !== undefined
                ? ` · ${entry.finishedAt - entry.startedAt}ms`
                : ''}
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export default RequestLog
