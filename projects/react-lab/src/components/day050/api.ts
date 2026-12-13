// Day 050 模拟服务端：内存任务数据、列表/分页查询、增删改、失败注入、请求日志。
// 脚手架只负责「服务端行为」；Query 的 mutation / 乐观更新 / 无限滚动由练习实现。

export type Task = {
  id: string
  title: string
  completed: boolean
  updatedAt: number
}

export type TaskPage = {
  items: Task[]
  nextCursor: number | null
}

export type RequestKind = 'list' | 'page' | 'create' | 'toggle' | 'delete'

export type RequestLogEntry = {
  id: number
  kind: RequestKind
  label: string
  startedAt: number
  finishedAt?: number
  outcome?: 'success' | 'error' | 'aborted'
}

const LATENCY_MS = 600

const SEED_TITLES = [
  '梳理 mutation 与 query 的差异',
  '实现新增任务',
  '实现乐观切换',
  '实现乐观删除',
  '验证失败回滚',
  '验证 onSettled 重拉',
  '实现游标分页',
  '实现加载更多',
  '核对 hasNextPage',
  '处理空列表',
  '补充请求日志',
  '观察失效前缀',
  '对比页码分页',
  '对比 useOptimistic',
  '整理面试速答',
  '更新学习单',
  '复习 049 缓存生命周期',
  '准备 051 预取与 SSR',
]

let tasks: Task[] = []
let nextTaskId = 0
let nextRequestId = 1
let failNextMutation = false

const requestLog: RequestLogEntry[] = []
let snapshot: RequestLogEntry[] = []
const listeners = new Set<() => void>()

function buildSeed() {
  tasks = SEED_TITLES.map((title, index) => ({
    id: `t${++nextTaskId}`,
    title,
    completed: index % 4 === 0,
    updatedAt: Date.now() - index * 60_000,
  }))
}

buildSeed()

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

function maybeFailMutation() {
  if (failNextMutation) {
    failNextMutation = false
    throw new Error('500：模拟写操作失败')
  }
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

export function resetTasks() {
  nextTaskId = 0
  buildSeed()
}

export function setFailNextMutation(value = true) {
  failNextMutation = value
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
    await delay(700, signal)
    finish(entry, 'success')
    return structuredClone(tasks)
  } catch (error) {
    finish(entry, isAbort(error) ? 'aborted' : 'error')
    throw error
  }
}

// 简化游标：cursor 是数组下标。真实项目应使用稳定 id / 时间戳，避免插入删除导致漂移。
export async function fetchTaskPage(
  cursor: number,
  limit: number,
  signal?: AbortSignal,
): Promise<TaskPage> {
  const entry = begin('page', `第 ${cursor / limit + 1} 页`)
  try {
    await delay(LATENCY_MS, signal)
    const items = tasks.slice(cursor, cursor + limit)
    const nextCursor = cursor + limit < tasks.length ? cursor + limit : null
    finish(entry, 'success')
    return structuredClone({ items, nextCursor })
  } catch (error) {
    finish(entry, isAbort(error) ? 'aborted' : 'error')
    throw error
  }
}

export async function createTask(title: string): Promise<Task> {
  const entry = begin('create', `新增：${title}`)
  try {
    await delay(500)
    maybeFailMutation()
    const task: Task = {
      id: `t${++nextTaskId}`,
      title,
      completed: false,
      updatedAt: Date.now(),
    }
    tasks = [task, ...tasks]
    finish(entry, 'success')
    return structuredClone(task)
  } catch (error) {
    finish(entry, 'error')
    throw error
  }
}

export async function toggleTask(id: string): Promise<Task> {
  const entry = begin('toggle', `切换：${id}`)
  try {
    await delay(500)
    maybeFailMutation()
    const current = tasks.find((task) => task.id === id)
    if (!current) throw new Error(`任务不存在：${id}`)
    const next: Task = { ...current, completed: !current.completed, updatedAt: Date.now() }
    tasks = tasks.map((task) => (task.id === id ? next : task))
    finish(entry, 'success')
    return structuredClone(next)
  } catch (error) {
    finish(entry, 'error')
    throw error
  }
}

export async function deleteTask(id: string): Promise<void> {
  const entry = begin('delete', `删除：${id}`)
  try {
    await delay(500)
    maybeFailMutation()
    tasks = tasks.filter((task) => task.id !== id)
    finish(entry, 'success')
  } catch (error) {
    finish(entry, 'error')
    throw error
  }
}
