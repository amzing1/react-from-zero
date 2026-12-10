import { useState, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from './hooks'
import {
  selectError,
  selectFilter,
  selectStats,
  selectStatus,
  selectVisibleTasks,
} from './selectors'
import { filterChanged, taskAdded, taskRemoved, taskToggled } from './tasksSlice'
import { fetchTasks } from './tasksThunks'
import type { Filter } from './types'

const FILTERS: Filter[] = ['all', 'active', 'done']
const FILTER_LABELS: Record<Filter, string> = {
  all: '全部',
  active: '未完成',
  done: '已完成',
}

const TaskBoard = () => {
  const [draft, setDraft] = useState('')
  const dispatch = useAppDispatch()
  const tasks = useAppSelector(selectVisibleTasks)
  const filter = useAppSelector(selectFilter)
  const status = useAppSelector(selectStatus)
  const error = useAppSelector(selectError)
  const stats = useAppSelector(selectStats)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = draft.trim()
    if (!title) return
    dispatch(taskAdded(title))
    setDraft('')
  }

  const load = (fail = false) => {
    void dispatch(fetchTasks(fail ? { fail: true } : undefined))
  }

  return (
    <section style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
      <h3 style={{ marginTop: 0 }}>任务板 · createSlice + createAsyncThunk</h3>

      <form onSubmit={submit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="输入任务标题"
          style={{ flex: 1, padding: 6 }}
        />
        <button type="submit">添加</button>
      </form>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <button onClick={() => load()} disabled={status === 'loading'}>
          加载任务
        </button>
        <button onClick={() => load(true)} disabled={status === 'loading'}>
          模拟失败加载
        </button>
        <span style={{ fontSize: 13 }}>status: {status}</span>
      </div>

      {status === 'failed' && error ? (
        <p style={{ color: 'crimson' }}>
          {error} <button onClick={() => load()}>重试</button>
        </p>
      ) : null}

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        {FILTERS.map((value) => (
          <button
            key={value}
            onClick={() => dispatch(filterChanged(value))}
            style={{
              fontWeight: value === filter ? 700 : 400,
              textDecoration: value === filter ? 'underline' : 'none',
            }}
          >
            {FILTER_LABELS[value]}
          </button>
        ))}
      </div>

      {tasks.length === 0 ? (
        <p>没有任务。可以添加，或点「加载任务」。</p>
      ) : (
        <ul style={{ paddingLeft: 20 }}>
          {tasks.map((task) => (
            <li key={task.id} style={{ marginBottom: 6 }}>
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => dispatch(taskToggled(task.id))}
                />{' '}
                <span style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
                  {task.title}
                </span>
              </label>
              <button
                onClick={() => dispatch(taskRemoved(task.id))}
                style={{ marginLeft: 8 }}
              >
                删除
              </button>
            </li>
          ))}
        </ul>
      )}

      <p style={{ color: '#555', fontSize: 13 }}>
        共 {stats.total} 条，已完成 {stats.done} 条（selectStats 由 createSelector
        记忆化）
      </p>
    </section>
  )
}

export default TaskBoard
