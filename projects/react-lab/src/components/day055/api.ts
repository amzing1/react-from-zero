// Day 055 模拟服务端：给路由 loader / action 练习用。
// 数据保存在内存里，刷新页面会重置；每个接口都有延迟，便于观察 pending UI 与并行加载。
// 请求日志通过 useSyncExternalStore 暴露给 RequestLog 组件，用来观察 loader / action 的调用时机。

export type Task = {
  id: string
  title: string
  completed: boolean
  createdAt: number
}

export type TaskFilter = 'all' | 'active' | 'done'

export type HeaderInfo = {
  user: string
  pendingCount: number
}

export type Stats = {
  total: number
  active: number
  done: number
}

export type LogEntry = {
  id: number
  name: string
  startedAt: number
  finishedAt?: number
  outcome?: 'ok' | 'error'
}

let seq = 100
let tasks: Task[] = [
  { id: 't1', title: '理解 loader 的运行时机', completed: true, createdAt: Date.now() - 50 * 60_000 },
  { id: 't2', title: '实现嵌套路由与 Outlet', completed: false, createdAt: Date.now() - 40 * 60_000 },
  { id: 't3', title: '用 action 处理表单提交', completed: false, createdAt: Date.now() - 30 * 60_000 },
  { id: 't4', title: '给详情页加错误边界', completed: false, createdAt: Date.now() - 20 * 60_000 },
  { id: 't5', title: '用 lazy 拆分统计页', completed: true, createdAt: Date.now() - 10 * 60_000 },
]

let logSeq = 0
let log: LogEntry[] = []
const listeners = new Set<() => void>()

const emitLog = () => {
  for (const listener of listeners) listener()
}

export function subscribeLog(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getLogSnapshot(): LogEntry[] {
  return log
}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

async function runLogged<T>(name: string, ms: number, task: () => T | Promise<T>): Promise<T> {
  const id = ++logSeq
  const entry: LogEntry = { id, name, startedAt: Date.now() }
  log = [...log, entry].slice(-40)
  emitLog()
  await sleep(ms)
  try {
    const result = await task()
    log = log.map((item) =>
      item.id === id ? { ...item, finishedAt: Date.now(), outcome: 'ok' } : item,
    )
    emitLog()
    return result
  } catch (error) {
    log = log.map((item) =>
      item.id === id ? { ...item, finishedAt: Date.now(), outcome: 'error' } : item,
    )
    emitLog()
    throw error
  }
}

export async function fetchHeader(): Promise<HeaderInfo> {
  return runLogged('fetchHeader', 500, () => ({
    user: '张三',
    pendingCount: tasks.filter((task) => !task.completed).length,
  }))
}

// filter: 'all' | 'active' | 'done'；传 'boom' 会抛异常，用来验证 ErrorBoundary。
export async function listTasks(filter: string): Promise<Task[]> {
  return runLogged('listTasks', 700, () => {
    if (filter === 'boom') {
      throw new Error('模拟服务端异常：listTasks failed')
    }
    if (filter === 'active') return tasks.filter((task) => !task.completed)
    if (filter === 'done') return tasks.filter((task) => task.completed)
    return [...tasks]
  })
}

export async function getTask(id: string): Promise<Task | null> {
  return runLogged('getTask', 500, () => tasks.find((task) => task.id === id) ?? null)
}

export async function createTask(title: string): Promise<Task> {
  return runLogged('createTask', 600, () => {
    const task: Task = {
      id: `t${++seq}`,
      title,
      completed: false,
      createdAt: Date.now(),
    }
    tasks = [task, ...tasks]
    return task
  })
}

export async function toggleTask(id: string): Promise<Task | null> {
  return runLogged('toggleTask', 400, () => {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    )
    return tasks.find((task) => task.id === id) ?? null
  })
}

export async function fetchStats(): Promise<Stats> {
  return runLogged('fetchStats', 500, () => {
    const done = tasks.filter((task) => task.completed).length
    return { total: tasks.length, active: tasks.length - done, done }
  })
}
