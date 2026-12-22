import {
  Form,
  Link,
  Outlet,
  useActionData,
  useFetcher,
  useLoaderData,
  useNavigation,
  useSearchParams,
} from 'react-router'
import type {
  createTaskAction,
  taskLoader,
  tasksLoader,
  toggleTaskAction,
} from './taskRoutes'

const filters = [
  ['all', '全部'],
  ['active', '进行中'],
  ['done', '已完成'],
] as const

export function TasksLayout() {
  return (
    <section>
      <h2>任务</h2>
      <Outlet />
    </section>
  )
}

export function TaskList() {
  const tasks = useLoaderData<typeof tasksLoader>()
  const result = useActionData<typeof createTaskAction>()
  const navigation = useNavigation()
  const [params, setParams] = useSearchParams()
  const filter = params.get('filter') ?? 'all'
  const creating = navigation.state === 'submitting'

  return (
    <>
      <Form method="post" className="my-4 flex items-center gap-2">
        <label>
          任务标题
          <input name="title" className="ml-2 rounded border px-2 py-1" />
        </label>
        <button type="submit" disabled={creating}>
          {creating ? '创建中…' : '创建任务'}
        </button>
      </Form>
      {result?.error && <p role="alert">{result.error}</p>}
      <div className="my-4 flex gap-2">
        {filters.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => {
              const next = new URLSearchParams(params)
              next.set('filter', value)
              setParams(next)
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {tasks.length === 0 ? (
        <p>没有符合筛选条件的任务</p>
      ) : (
        <ul className="list-disc space-y-1 pl-5">
          {tasks.map((task) => (
            <li key={task.id}>
              <Link className="underline" to={task.id}>
                {task.title}
              </Link>
              {' · '}
              {task.completed ? '已完成' : '进行中'}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export function TaskDetail() {
  const task = useLoaderData<typeof taskLoader>()
  const fetcher = useFetcher<typeof toggleTaskAction>()
  const busy = fetcher.state !== 'idle'
  const error =
    fetcher.data && 'error' in fetcher.data ? fetcher.data.error : undefined

  return (
    <>
      <h3>{task.title}</h3>
      <p>状态：{task.completed ? '已完成' : '进行中'}</p>
      <fetcher.Form method="post" className="my-3">
        <input type="hidden" name="intent" value="toggle" />
        <button type="submit" disabled={busy}>
          {busy ? '保存中…' : task.completed ? '标记为进行中' : '标记为已完成'}
        </button>
      </fetcher.Form>
      {error && <p role="alert">{error}</p>}
      <Link className="underline" to="/tasks">
        返回列表
      </Link>
    </>
  )
}
