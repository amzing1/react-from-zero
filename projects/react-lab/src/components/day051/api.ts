// Day 051 模拟服务端：列表 / 详情 / 统计，带请求日志、失败注入、AbortSignal。
// 脚手架只负责「服务端行为」；依赖查询、预取、SSR 水合由练习实现。

export type Task = {
  id: string
  title: string
  completed: boolean
  updatedAt: number
}

export type TaskDetail = Task & {
  description: string
  owner: string
  tags: string[]
}

export type TaskStats = {
  total: number
  completed: number
  active: number
}

export type RequestKind = 'list' | 'detail' | 'stats'

export type RequestLogEntry = {
  id: number
  kind: RequestKind
  label: string
  startedAt: number
  finishedAt?: number
  outcome?: 'success' | 'error' | 'aborted'
}

const LATENCY_MS = {
  list: 650,
  detail: 500,
  stats: 400,
} as const

const seed: TaskDetail[] = [
  {
    id: 't1',
    title: '梳理 Query 缓存模型',
    completed: true,
    updatedAt: Date.now() - 5 * 60_000,
    description: 'key → Query → observer 的订阅链路',
    owner: '张三',
    tags: ['react-query', 'cache'],
  },
  {
    id: 't2',
    title: '实现任务列表查询',
    completed: false,
    updatedAt: Date.now() - 4 * 60_000,
    description: 'useQuery + queryKey + signal',
    owner: '李四',
    tags: ['react-query'],
  },
  {
    id: 't3',
    title: '验证 staleTime 行为',
    completed: false,
    updatedAt: Date.now() - 3 * 60_000,
    description: 'fresh / stale 与重新验证触发点',
    owner: '王五',
    tags: ['cache', 'stale'],
  },
  {
    id: 't4',
    title: '验证 gcTime 回收',
    completed: true,
    updatedAt: Date.now() - 2 * 60_000,
    description: 'inactive 后缓存保留多久',
    owner: '赵六',
    tags: ['cache', 'gc'],
  },
  {
    id: 't5',
    title: '观察请求去重',
    completed: false,
    updatedAt: Date.now() - 60_000,
    description: '同 key 多 observer 只发一次请求',
    owner: '张三',
    tags: ['dedupe'],
  },
  {
    id: 't6',
    title: '准备 051 预取与 SSR',
    completed: false,
    updatedAt: Date.now() - 30_000,
    description: 'queryClient.query / dehydrate / HydrationBoundary',
    owner: '李四',
    tags: ['prefetch', 'ssr'],
  },
]

let tasks = seed
let nextRequestId = 1
let failNextRequest = false

const requestLog: RequestLogEntry[] = []
let snapshot: RequestLogEntry[] = []
const listeners = new Set<() => void>()

function publish() {
  snapshot = requestLog.map((entry) => ({ ...entry }))
  listeners.forEach((listener) => listener())
}

function begin(kind: RequestKind, label: string): RequestLogEntry {
  const entry: RequestLogEntry = {
    id: nextRequestId++,
    kind,
    label,
    startedAt: Date.now(),
  }
  requestLog.push(entry)
  publish()
  return entry
}

function finish(entry: RequestLogEntry, outcome: RequestLogEntry['outcome']) {
  entry.outcome = outcome
  entry.finishedAt = Date.now()
  publish()
}

function isAbort(error: unknown) {
  return error instanceof DOMException && error.name === 'AbortError'
}

function delay(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'))
      return
    }
    const timer = setTimeout(() => {
      cleanup()
      resolve()
    }, ms)
    const onAbort = () => {
      cleanup()
      reject(new DOMException('Aborted', 'AbortError'))
    }
    const cleanup = () => {
      clearTimeout(timer)
      signal?.removeEventListener('abort', onAbort)
    }
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

function maybeFail() {
  if (failNextRequest) {
    failNextRequest = false
    throw new Error('500：模拟服务端错误')
  }
}

export function setFailNextRequest(value = true) {
  failNextRequest = value
}

export function subscribeRequestLog(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getRequestLogSnapshot(): RequestLogEntry[] {
  if (snapshot.length === 0 && requestLog.length > 0) publish()
  return snapshot
}

export async function fetchTaskList(signal?: AbortSignal): Promise<Task[]> {
  const entry = begin('list', '任务列表')
  try {
    await delay(LATENCY_MS.list, signal)
    maybeFail()
    finish(entry, 'success')
    return structuredClone(tasks)
  } catch (error) {
    finish(entry, isAbort(error) ? 'aborted' : 'error')
    throw error
  }
}

export async function fetchTaskDetail(id: string, signal?: AbortSignal): Promise<TaskDetail> {
  const entry = begin('detail', `详情：${id}`)
  try {
    await delay(LATENCY_MS.detail, signal)
    maybeFail()
    const task = tasks.find((item) => item.id === id)
    if (!task) throw new Error(`任务不存在：${id}`)
    finish(entry, 'success')
    return structuredClone(task)
  } catch (error) {
    finish(entry, isAbort(error) ? 'aborted' : 'error')
    throw error
  }
}

export async function fetchTaskStats(signal?: AbortSignal): Promise<TaskStats> {
  const entry = begin('stats', '任务统计')
  try {
    await delay(LATENCY_MS.stats, signal)
    maybeFail()
    const completed = tasks.filter((task) => task.completed).length
    finish(entry, 'success')
    return {
      total: tasks.length,
      completed,
      active: tasks.length - completed,
    }
  } catch (error) {
    finish(entry, isAbort(error) ? 'aborted' : 'error')
    throw error
  }
}
