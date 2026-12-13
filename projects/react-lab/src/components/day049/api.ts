// 模拟服务端：固定延迟、请求日志、可控失败、支持 AbortSignal。
// 这是脚手架，今天的学习目标是 Query 的缓存行为，不是网络层。

export type TaskStatus = 'todo' | 'doing' | 'done'

export type Task = {
  id: string
  title: string
  status: TaskStatus
  updatedAt: number
}

export type RequestOutcome = 'success' | 'error' | 'aborted'

export type RequestLogEntry = {
  id: number
  status: TaskStatus | 'all'
  startedAt: number
  finishedAt?: number
  outcome?: RequestOutcome
}

const LATENCY_MS = 700

const seed: Task[] = [
  { id: 't1', title: '梳理 Query 缓存模型', status: 'todo', updatedAt: Date.now() },
  { id: 't2', title: '实现任务列表查询', status: 'doing', updatedAt: Date.now() },
  { id: 't3', title: '验证 staleTime 行为', status: 'done', updatedAt: Date.now() },
  { id: 't4', title: '验证 gcTime 回收', status: 'todo', updatedAt: Date.now() },
  { id: 't5', title: '观察请求去重', status: 'doing', updatedAt: Date.now() },
  { id: 't6', title: '填写实验记录表', status: 'done', updatedAt: Date.now() },
]

const requestLog: RequestLogEntry[] = []
let nextRequestId = 1
let failNextRequest = false
let snapshot: RequestLogEntry[] = []
const listeners = new Set<() => void>()

function publish() {
  snapshot = requestLog.map((entry) => ({ ...entry }))
  listeners.forEach((listener) => listener())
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

export async function fetchTasks(
  status: TaskStatus | 'all',
  signal?: AbortSignal,
): Promise<Task[]> {
  const entry: RequestLogEntry = {
    id: nextRequestId++,
    status,
    startedAt: Date.now(),
  }
  requestLog.push(entry)
  publish()

  try {
    await delay(LATENCY_MS, signal)
    if (failNextRequest) {
      failNextRequest = false
      throw new Error('500：模拟服务端错误')
    }
    const data = status === 'all' ? seed : seed.filter((task) => task.status === status)
    entry.outcome = 'success'
    return structuredClone(data)
  } catch (error) {
    entry.outcome =
      error instanceof DOMException && error.name === 'AbortError' ? 'aborted' : 'error'
    throw error
  } finally {
    entry.finishedAt = Date.now()
    publish()
  }
}
