import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { useState } from 'react'
import { BrowserRouter, Navigate, useSearchParams } from 'react-router'
import {
  optimisticPage,
  taskListOptions,
  taskListsKey,
  updateTask,
  type TaskFilter,
} from './task'

const pageSize = 5
const labels = {
  all: '全部',
  todo: '待办',
  doing: '进行中',
  completed: '已完成',
} satisfies Record<TaskFilter, string>

function isFilter(value: string | null): value is TaskFilter {
  return value !== null && Object.hasOwn(labels, value)
}

function Dashboard() {
  const [params, setParams] = useSearchParams()
  const [fail, setFail] = useState(false)
  const rawStatus = params.get('status')
  const status = isFilter(rawStatus) ? rawStatus : 'doing'
  const rawPage = Number(params.get('page'))
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1
  const options = taskListOptions({ status, page, pageSize })
  const client = useQueryClient()
  const list = useQuery(options)
  const mutation = useMutation({
    mutationFn: updateTask,
    onMutate: async (change) => {
      const key = options.queryKey
      await client.cancelQueries({ queryKey: key, exact: true })
      const previous = client.getQueryData(key)
      client.setQueryData(key, (current) =>
        current ? optimisticPage(current, status, change) : undefined,
      )
      return { key, previous }
    },
    onError: (_error, _change, rollback) => {
      if (rollback?.previous)
        client.setQueryData(rollback.key, rollback.previous)
    },
    onSettled: () => client.invalidateQueries({ queryKey: taskListsKey }),
  })

  const lastPage = Math.max(1, Math.ceil((list.data?.total ?? 0) / pageSize))

  function pageParams(nextPage: number, nextStatus = status) {
    const next = new URLSearchParams(params)
    next.set('status', nextStatus)
    next.set('page', String(nextPage))
    return next
  }

  if (
    list.isSuccess &&
    !list.isFetching &&
    !mutation.isPending &&
    page > lastPage
  ) {
    return (
      <Navigate
        replace
        to={{ search: '?' + pageParams(lastPage).toString() }}
      />
    )
  }

  function changePage(nextPage: number, nextStatus = status) {
    mutation.reset()
    setParams(pageParams(nextPage, nextStatus))
  }

  return (
    <main className="mx-auto max-w-3xl space-y-4 p-4">
      <h1>Day 054 · 任务 Dashboard</h1>
      <div className="flex flex-wrap gap-4">
        <label>
          任务状态
          <select
            className="ml-2 rounded border px-2"
            value={status}
            disabled={mutation.isPending}
            onChange={(event) => {
              if (isFilter(event.target.value))
                changePage(1, event.target.value)
            }}
          >
            {Object.entries(labels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <input
            type="checkbox"
            checked={fail}
            disabled={mutation.isPending}
            onChange={(event) => setFail(event.target.checked)}
          />
          模拟提交失败
        </label>
      </div>
      {mutation.isPending && <p role="status">保存中…</p>}
      {mutation.isError && <p role="alert">{mutation.error.message}</p>}
      {list.isPending && <p role="status">正在加载任务…</p>}
      {list.isError && (
        <p role="alert">
          任务加载失败 <button onClick={() => void list.refetch()}>重试</button>
        </p>
      )}
      {list.data && (
        <>
          <p>共 {list.data.total} 条任务</p>
          {list.data.items.length === 0 ? (
            <p>当前页没有任务</p>
          ) : (
            <ul className="space-y-2">
              {list.data.items.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center gap-3 rounded border p-2"
                >
                  <span>{task.title}</span>
                  <span>{labels[task.status]}</span>
                  <button
                    className="ml-auto underline"
                    disabled={mutation.isPending}
                    onClick={() =>
                      mutation.mutate({
                        id: task.id,
                        status:
                          task.status === 'completed' ? 'doing' : 'completed',
                        fail,
                      })
                    }
                  >
                    {task.status === 'completed' ? '恢复进行中' : '标记完成'}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <nav className="flex gap-4" aria-label="任务分页">
            <button
              disabled={page === 1 || mutation.isPending}
              onClick={() => changePage(page - 1)}
            >
              上一页
            </button>
            <span>第 {page} 页</span>
            <button
              disabled={page >= lastPage || mutation.isPending}
              onClick={() => changePage(page + 1)}
            >
              下一页
            </button>
          </nav>
        </>
      )}
    </main>
  )
}

export default function Day054Demo() {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { retry: false, staleTime: 15_000 } },
      }),
  )

  return (
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    </QueryClientProvider>
  )
}
