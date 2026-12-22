import { useSyncExternalStore } from 'react'
import { getEventLogSnapshot, subscribeEventLog } from './mockRealtime'

const EventLog = () => {
  const events = useSyncExternalStore(subscribeEventLog, getEventLogSnapshot)
  const recent = events.slice(-12).reverse()

  return (
    <div>
      <h3>实时事件日志（最近 12 条）</h3>
      {recent.length === 0 ? (
        <p>暂无事件</p>
      ) : (
        <ol>
          {recent.map((event) => (
            <li key={event.id}>
              #{event.id} {event.type} ·{' '}
              {'title' in event.payload ? event.payload.title : event.payload.id} ·{' '}
              {new Date(event.sentAt).toLocaleTimeString()}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

export default EventLog
