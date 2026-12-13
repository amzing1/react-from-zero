import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import {
  fetchTasks,
  getRequestLogSnapshot,
  setFailNextRequest,
  subscribeRequestLog,
  type TaskStatus,
} from './api'
import { memo, useState, useSyncExternalStore } from 'react'

const useTasks = (
  status: TaskStatus | 'all',
  staleTime: number,
  gcTime: number,
  retry: number,
) => {
  const query = useQuery({
    queryKey: ['tasks', { status }],
    queryFn: ({ signal }) => fetchTasks(status, signal),
    staleTime,
    gcTime,
    retry,
    placeholderData: keepPreviousData,
  })
  return query
}

const useLogStore = () => {
  const logs = useSyncExternalStore(subscribeRequestLog, getRequestLogSnapshot)
  return {
    logs,
  }
}

interface Props {
  staleTime: number
  gcTime: number
  status: TaskStatus | 'all'
  retry: number
}
const TaskList = memo(({ staleTime, gcTime, status, retry }: Props) => {
  console.log('render tasklist')
  const query = useTasks(status, staleTime * 1000, gcTime * 1000, retry)

  return (
    <div>
      <div className="flex gap-3">
        <div>status: {query.status}</div>
        <div>fetchStatus: {query.fetchStatus}</div>
        <div>isPending: {query.isPending.toString()}</div>
        <div>isStale: {query.isStale.toString()}</div>
        <div>isFetching: {query.isFetching.toString()}</div>
        <div>isPlaceHolderData: {query.isPlaceholderData.toString()}</div>
        <div>
          dataUpdateAt:{' '}
          {query.dataUpdatedAt
            ? new Date(query.dataUpdatedAt).toLocaleString()
            : '-'}
        </div>
      </div>
      {query.isPending && <div>loading...</div>}
      {query.data && (
        <div className="space-y-2">
          {query.data.map((v) => (
            <div key={v.id}>
              {v.title} - {v.status}
            </div>
          ))}
        </div>
      )}
    </div>
  )
})

const LogPanel = memo(() => {
  const { logs } = useLogStore()
  return (
    <div>
      <div>log panel:</div>
      {logs.map((v) => (
        <div key={v.id}>
          {v.status}-{v.startedAt}
        </div>
      ))}
    </div>
  )
})

const CacheLifcycleLab = () => {
  const queryClient = useQueryClient()
  const [showA, setShowA] = useState(true)
  const [showB, setShowB] = useState(true)
  const [staleTime, setStaleTime] = useState(0)
  const [gcTime, setGcTime] = useState(5)
  const [status, setStatus] = useState<TaskStatus | 'all'>('all')
  const [retry, setRetry] = useState(0)

  return (
    <div>
      <div className="space-x-3">
        <input
          type="checkbox"
          checked={showA}
          onChange={() => setShowA((prev) => !prev)}
        />
        <input
          type="checkbox"
          checked={showB}
          onChange={() => setShowB((prev) => !prev)}
        />
        <button onClick={() => setFailNextRequest()}>fail next request</button>
        <button
          onClick={() => queryClient.removeQueries({ queryKey: ['tasks'] })}
        >
          removeQueries
        </button>
        <button
          onClick={() => queryClient.invalidateQueries({ queryKey: ['tasks'] })}
        >
          invalidateQueries
        </button>
        <select
          value={staleTime}
          onChange={(e) => setStaleTime(Number(e.target.value))}
        >
          <option value={0}>0s</option>
          <option value={5}>5s</option>
          <option value={30}>30s</option>
        </select>
        <select
          value={gcTime}
          onChange={(e) => setGcTime(Number(e.target.value))}
        >
          <option value={0}>0s</option>
          <option value={5}>5s</option>
          <option value={30}>30s</option>
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus | 'all')}
        >
          <option value="all">all</option>
          <option value="todo">todo</option>
          <option value="doing">doing</option>
          <option value="done">done</option>
        </select>
        <select
          value={retry}
          onChange={(e) => setRetry(Number(e.target.value))}
        >
          <option value={0}>0</option>
          <option value={2}>2</option>
        </select>
      </div>
      <div className="flex gap-6">
        {showA && (
          <TaskList
            staleTime={staleTime}
            gcTime={gcTime}
            status={status}
            retry={retry}
          />
        )}
        {showB && (
          <TaskList
            staleTime={staleTime}
            gcTime={gcTime}
            status={status}
            retry={retry}
          />
        )}
      </div>

      <LogPanel />
    </div>
  )
}

export default CacheLifcycleLab
