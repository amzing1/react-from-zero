import { useState, type FormEvent } from 'react'
import { useAddTaskMutation, useGetTasksQuery } from './api'
import { getQueryRequestCount } from './mockApi'

const QueryConsumer = ({ label }: { label: string }) => {
  const { data = [], isLoading } = useGetTasksQuery()

  return (
    <p style={{ margin: '4px 0', fontSize: 13 }}>
      消费者 {label}：{isLoading ? '加载中…' : `${data.length} 条缓存数据`}
    </p>
  )
}

const QueryLab = () => {
  const [draft, setDraft] = useState('')
  const { data = [], isLoading, isFetching, isError, refetch } = useGetTasksQuery()
  const [addTask, { isLoading: isAdding }] = useAddTaskMutation()

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = draft.trim()
    if (!title) return
    setDraft('')
    await addTask(title)
  }

  return (
    <section
      style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16, marginTop: 16 }}
    >
      <h3 style={{ marginTop: 0 }}>RTK Query · 缓存、去重与 tags 失效</h3>

      <form onSubmit={submit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="新增一条 RTK Query 任务"
          style={{ flex: 1, padding: 6 }}
        />
        <button type="submit" disabled={isAdding}>
          {isAdding ? '提交中…' : '新增'}
        </button>
      </form>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
        <button onClick={() => void refetch()}>手动刷新</button>
        <span style={{ fontSize: 13 }}>
          isLoading: {String(isLoading)} · isFetching: {String(isFetching)} · 请求次数:{' '}
          {getQueryRequestCount()}
        </span>
      </div>

      {isError ? <p style={{ color: 'crimson' }}>加载失败</p> : null}

      <QueryConsumer label="A" />
      <QueryConsumer label="B" />

      <ul style={{ paddingLeft: 20, marginTop: 8 }}>
        {data.map((task) => (
          <li key={task.id} style={{ marginBottom: 4 }}>
            {task.title}
          </li>
        ))}
      </ul>

      <p style={{ color: '#555', fontSize: 13 }}>
        两个消费者使用同一个 cache key（getTasks + 无参数）：挂载时只发一次请求；
        新增后 addTask 的 invalidatesTags 让缓存失效，自动重取一次。
      </p>
    </section>
  )
}

export default QueryLab
