// Day 052 模拟 HTTP 服务：返回真实 Response，覆盖正常 / 500 / 业务错误 / 网络错误 /
// 非 JSON / 坏 DTO / 超时 / abort。数据层由练习实现，这里只模拟服务端行为。

export type MockMode =
  | 'normal'
  | 'http500'
  | 'business'
  | 'network'
  | 'plain'
  | 'invalidDto'
  | 'slow'

export type MockFetch = (
  input: RequestInfo | URL,
  init?: RequestInit,
) => Promise<Response>

export type RequestLogEntry = {
  id: number
  method: string
  path: string
  mode: MockMode
  startedAt: number
  finishedAt?: number
  status?: number
  outcome?: 'success' | 'error' | 'aborted'
}

type TaskDto = {
  id: string
  title: string
  completed: 0 | 1
  updated_at: string
}

const LATENCY_MS = 500
const SLOW_LATENCY_MS = 3_000

let mode: MockMode = 'normal'
let nextRequestId = 1
let nextTaskId = 0
let tasks: TaskDto[] = []

function buildSeed() {
  tasks = [
    { id: 't1', title: '设计 API Client', completed: 1, updated_at: new Date(Date.now() - 300_000).toISOString() },
    { id: 't2', title: '定义 DTO 与领域模型', completed: 0, updated_at: new Date(Date.now() - 240_000).toISOString() },
    { id: 't3', title: '归一化错误分类', completed: 0, updated_at: new Date(Date.now() - 180_000).toISOString() },
    { id: 't4', title: '接入 queryOptions', completed: 0, updated_at: new Date(Date.now() - 120_000).toISOString() },
    { id: 't5', title: '验证取消与超时', completed: 1, updated_at: new Date(Date.now() - 60_000).toISOString() },
  ]
  nextTaskId = tasks.length
}

buildSeed()

const requestLog: RequestLogEntry[] = []
let snapshot: RequestLogEntry[] = []
const listeners = new Set<() => void>()

function publish() {
  snapshot = requestLog.map((entry) => ({ ...entry }))
  listeners.forEach((listener) => listener())
}

function begin(method: string, path: string): RequestLogEntry {
  const entry: RequestLogEntry = {
    id: nextRequestId++,
    method,
    path,
    mode,
    startedAt: Date.now(),
  }
  requestLog.push(entry)
  publish()
  return entry
}

function finish(entry: RequestLogEntry) {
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

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function errorBody(code: string, message: string, details?: unknown) {
  return { code, message, details, requestId: `req_${nextRequestId}` }
}

export function setMockMode(nextMode: MockMode) {
  mode = nextMode
}

export function getMockMode() {
  return mode
}

export function resetMockData() {
  nextTaskId = 0
  buildSeed()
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

function route(url: URL, method: string, bodyText: string | null): Response {
  const path = url.pathname

  if (method === 'GET' && path === '/tasks') {
    if (mode === 'plain') {
      return new Response('this is not json', {
        status: 200,
        headers: { 'Content-Type': 'text/plain' },
      })
    }
    if (mode === 'invalidDto') {
      return jsonResponse([
        { id: 'bad', title: '坏数据', completed: 'yes', updated_at: 'not-a-date' },
      ])
    }
    const filter = url.searchParams.get('filter') ?? 'all'
    const filtered =
      filter === 'active'
        ? tasks.filter((task) => task.completed === 0)
        : filter === 'done'
          ? tasks.filter((task) => task.completed === 1)
          : tasks
    return jsonResponse(filtered)
  }

  if (method === 'GET' && path.startsWith('/tasks/')) {
    const id = decodeURIComponent(path.slice('/tasks/'.length))
    if (mode === 'invalidDto') {
      return jsonResponse({ id, title: 42, completed: 2 })
    }
    const task = tasks.find((item) => item.id === id)
    if (!task) {
      return jsonResponse(errorBody('TASK_NOT_FOUND', `任务不存在：${id}`), 404)
    }
    return jsonResponse(task)
  }

  if (method === 'POST' && path === '/tasks') {
    let input: { title?: unknown } = {}
    try {
      input = bodyText ? (JSON.parse(bodyText) as { title?: unknown }) : {}
    } catch {
      return jsonResponse(errorBody('INVALID_JSON', '请求体不是合法 JSON'), 400)
    }
    const title = typeof input.title === 'string' ? input.title.trim() : ''
    if (title.length < 2) {
      return jsonResponse(
        errorBody('TASK_TITLE_INVALID', '标题至少 2 个字', { field: 'title' }),
        422,
      )
    }
    const task: TaskDto = {
      id: `t${++nextTaskId}`,
      title,
      completed: 0,
      updated_at: new Date().toISOString(),
    }
    tasks = [task, ...tasks]
    return jsonResponse(task, 201)
  }

  return jsonResponse(errorBody('NOT_FOUND', `接口不存在：${method} ${path}`), 404)
}

export function createMockFetch(): MockFetch {
  return async (input, init) => {
    const rawUrl =
      input instanceof Request ? input.url : input instanceof URL ? input.toString() : input
    const url = new URL(rawUrl, 'http://mock.local')
    const method = (init?.method ?? (input instanceof Request ? input.method : 'GET')).toUpperCase()
    const signal = init?.signal ?? (input instanceof Request ? input.signal : undefined)
    const bodyText = typeof init?.body === 'string' ? init.body : null

    const entry = begin(method, url.pathname + url.search)

    try {
      await delay(mode === 'slow' ? SLOW_LATENCY_MS : LATENCY_MS, signal)

      if (mode === 'network') {
        throw new TypeError('Failed to fetch')
      }

      if (mode === 'http500') {
        const response = jsonResponse(
          errorBody('INTERNAL_ERROR', '服务器开小差了'),
          500,
        )
        entry.status = response.status
        entry.outcome = 'error'
        return response
      }

      if (mode === 'business') {
        const response = jsonResponse(
          errorBody('TASK_TITLE_INVALID', '标题至少 2 个字', { field: 'title' }),
          422,
        )
        entry.status = response.status
        entry.outcome = 'error'
        return response
      }

      const response = route(url, method, bodyText)
      entry.status = response.status
      entry.outcome = response.ok ? 'success' : 'error'
      return response
    } catch (error) {
      entry.outcome = isAbort(error) ? 'aborted' : 'error'
      throw error
    } finally {
      finish(entry)
    }
  }
}
