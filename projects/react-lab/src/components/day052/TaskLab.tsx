import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { isApiError } from './api/errors'
import { tasksApi } from './api/http'
import { taskKeys, taskQueries } from './api/queryOptions'
import type { TaskFilter } from './api/tasks'
import MockModeBar from './MockModeBar'

const FILTERS: TaskFilter[] = ['all', 'active', 'done']

function ErrorPanel({ error }: { error: unknown }) {
  if (!error) return null

  if (!isApiError(error)) {
    return <pre className="text-red-600">未知错误：{String(error)}</pre>
  }

  return (
    <div className="rounded border border-red-300 p-2 text-sm text-red-700">
      <div>
        kind: {error.kind} · retryable: {String(error.retryable)}
      </div>
      <div>message: {error.message}</div>
      {error.status !== undefined && <div>status: {error.status}</div>}
      {error.code && <div>code: {error.code}</div>}
      {error.requestId && <div>requestId: {error.requestId}</div>}
      {error.details !== undefined && (
        <pre className="overflow-auto">{JSON.stringify(error.details)}</pre>
      )}
    </div>
  )
}

const TaskLab = () => {
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState<TaskFilter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [title, setTitle] = useState('')

  const listQuery = useQuery(taskQueries.list(filter))
  const detailQuery = useQuery({
    ...taskQueries.detail(selectedId ?? ''),
    enabled: selectedId !== null,
  })

  const createMutation = useMutation({
    mutationFn: (nextTitle: string) => tasksApi.create({ title: nextTitle }),
    onSuccess: () => {
      setTitle('')
      void queryClient.invalidateQueries({ queryKey: taskKeys.all })
    },
  })

  const handleCreate = () => {
    const trimmed = title.trim()
    if (trimmed.length < 2 || createMutation.isPending) return
    createMutation.mutate(trimmed)
  }

  return (
    <section className="flex flex-col gap-4">
      <h2>任务 052 · 数据层架构</h2>
      <MockModeBar />

      <div className="flex items-center gap-2">
        <label htmlFor="task-filter">筛选</label>
        <select
          id="task-filter"
          value={filter}
          onChange={(event) => setFilter(event.target.value as TaskFilter)}
        >
          {FILTERS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <button onClick={() => void queryClient.cancelQueries({ queryKey: taskKeys.lists() })}>
          取消列表请求
        </button>
        <button onClick={() => void listQuery.refetch()}>重新请求列表</button>
      </div>

      <div>
        <div className="text-sm">
          list: status={listQuery.status} · isPending={String(listQuery.isPending)} · isFetching=
          {String(listQuery.isFetching)} · isStale={String(listQuery.isStale)}
        </div>
        {listQuery.isPending && <p>加载中…</p>}
        {listQuery.isError && <ErrorPanel error={listQuery.error} />}
        {listQuery.isSuccess && listQuery.data.length === 0 && <p>暂无任务</p>}
        {listQuery.isSuccess && listQuery.data.length > 0 && (
          <ul className="flex flex-col gap-1">
            {listQuery.data.map((task) => (
              <li key={task.id} className="flex items-center gap-2">
                <span>{task.completed ? '✅' : '⬜'}</span>
                <span>{task.title}</span>
                <span className="text-xs text-gray-500">
                  {new Date(task.updatedAt).toLocaleTimeString()}
                </span>
                <button onClick={() => setSelectedId(task.id)}>详情</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3>详情</h3>
        <div className="text-sm">
          detail: status={detailQuery.status} · fetchStatus={detailQuery.fetchStatus} · isFetching=
          {String(detailQuery.isFetching)} · isStale={String(detailQuery.isStale)}
        </div>
        {selectedId === null && <p>请选择任务</p>}
        {detailQuery.isError && <ErrorPanel error={detailQuery.error} />}
        {detailQuery.data && (
          <div>
            <div>id: {detailQuery.data.id}</div>
            <div>title: {detailQuery.data.title}</div>
            <div>completed: {String(detailQuery.data.completed)}</div>
            <div>updatedAt: {new Date(detailQuery.data.updatedAt).toLocaleString()}</div>
          </div>
        )}
      </div>

      <div>
        <h3>创建任务</h3>
        <div className="flex items-center gap-2">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="标题（至少 2 个字）"
            disabled={createMutation.isPending}
          />
          <button
            onClick={handleCreate}
            disabled={createMutation.isPending || title.trim().length < 2}
          >
            {createMutation.isPending ? '提交中…' : '创建'}
          </button>
        </div>
        {createMutation.isError && <ErrorPanel error={createMutation.error} />}
        {createMutation.isSuccess && <p>创建成功：{createMutation.data.title}</p>}
      </div>
    </section>
  )
}

export default TaskLab
