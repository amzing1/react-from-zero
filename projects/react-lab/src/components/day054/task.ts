import { queryOptions } from '@tanstack/react-query'

export type Status = 'todo' | 'doing' | 'completed'
export type TaskFilter = Status | 'all'
export type TaskListParams = {
  status: TaskFilter
  page: number
  pageSize: number
}
type Task = { id: string; title: string; status: Status }
export type TaskPage = { items: Task[]; total: number }
export type TaskUpdate = { id: string; status: Status; fail: boolean }

let tasks: Task[] = Array.from({ length: 11 }, (_, index) => ({
  id: String(index + 1),
  title: '任务 ' + (index + 1),
  status: 'doing',
}))

const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

async function listTasks(
  { status, page, pageSize }: TaskListParams,
  signal: AbortSignal,
) {
  await delay(250)
  signal.throwIfAborted()
  const matching =
    status === 'all' ? tasks : tasks.filter((task) => task.status === status)
  const offset = (page - 1) * pageSize
  return {
    items: matching.slice(offset, offset + pageSize),
    total: matching.length,
  }
}

export async function updateTask({ id, status, fail }: TaskUpdate) {
  await delay(700)
  if (fail) throw new Error('模拟保存失败，已恢复原来的任务列表')
  if (!tasks.some((task) => task.id === id)) throw new Error('任务不存在')

  tasks = tasks.map((task) => (task.id === id ? { ...task, status } : task))
}

export const taskListsKey = ['tasks', 'list'] as const

export function taskListOptions(params: TaskListParams) {
  return queryOptions({
    queryKey: [...taskListsKey, params] as const,
    queryFn: ({ signal }) => listTasks(params, signal),
  })
}

export function optimisticPage(
  page: TaskPage,
  filter: TaskFilter,
  { id, status }: TaskUpdate,
): TaskPage {
  if (!page.items.some((task) => task.id === id)) return page
  if (filter === 'all' || filter === status) {
    return {
      ...page,
      items: page.items.map((task) =>
        task.id === id ? { ...task, status } : task,
      ),
    }
  }

  return {
    items: page.items.filter((task) => task.id !== id),
    total: page.total - 1,
  }
}
