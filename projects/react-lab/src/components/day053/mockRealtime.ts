// Day 053 模拟实时服务端：
// - REST fetchTasks：首屏快照
// - MockEventSource：模拟 SSE（自动重连、Last-Event-ID 续传、离线/在线）
// - 服务端模拟推送：task.created / task.updated / task.deleted
// 练习负责把事件同步进 Query 缓存；这里只模拟服务端行为与传输。

export type Task = {
  id: string
  title: string
  completed: boolean
  updatedAt: number
}

export type RealtimeEvent =
  | { id: number; type: 'task.created'; payload: Task; sentAt: number }
  | { id: number; type: 'task.updated'; payload: Task; sentAt: number }
  | { id: number; type: 'task.deleted'; payload: { id: string }; sentAt: number }

export type RealtimeEventType = RealtimeEvent['type']

const REST_LATENCY_MS = 500
const CONNECT_LATENCY_MS = 300
const RECONNECT_BASE_MS = 500
const RECONNECT_CAP_MS = 3_000

let serverOnline = true
let nextTaskId = 0
let nextEventId = 0
let restFetchCount = 0
let tasks: Task[] = []

const eventLog: RealtimeEvent[] = []
let eventSnapshot: RealtimeEvent[] = []
const eventLogListeners = new Set<() => void>()
const subscribers = new Set<(event: RealtimeEvent) => void>()
const activeConnections = new Set<{ drop: () => void }>()

function buildSeed() {
  tasks = [
    { id: 't1', title: '设计实时事件协议', completed: true, updatedAt: Date.now() - 300_000 },
    { id: 't2', title: '实现 SSE 订阅 Hook', completed: false, updatedAt: Date.now() - 240_000 },
    { id: 't3', title: '对比 setQueryData 与 invalidate', completed: false, updatedAt: Date.now() - 180_000 },
    { id: 't4', title: '验证断线重连与 Last-Event-ID', completed: false, updatedAt: Date.now() - 120_000 },
    { id: 't5', title: '配置轮询兜底', completed: true, updatedAt: Date.now() - 60_000 },
  ]
  nextTaskId = tasks.length
}

buildSeed()

function publishEvents() {
  eventSnapshot = eventLog.slice()
  eventLogListeners.forEach((listener) => listener())
}

function emitEvent(event: RealtimeEvent) {
  eventLog.push(event)
  publishEvents()
  for (const subscriber of [...subscribers]) {
    subscriber(event)
  }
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

export function getRestFetchCount() {
  return restFetchCount
}

export async function fetchTasks(signal?: AbortSignal): Promise<Task[]> {
  restFetchCount += 1
  try {
    await delay(REST_LATENCY_MS, signal)
    return structuredClone(tasks)
  } catch (error) {
    if (isAbort(error)) throw error
    throw error
  }
}

export function isServerOnline() {
  return serverOnline
}

export function setServerOnline(online: boolean) {
  serverOnline = online
  if (!online) {
    for (const connection of [...activeConnections]) {
      connection.drop()
    }
  }
}

export function subscribeEventLog(listener: () => void) {
  eventLogListeners.add(listener)
  return () => {
    eventLogListeners.delete(listener)
  }
}

export function getEventLogSnapshot(): RealtimeEvent[] {
  if (eventSnapshot.length === 0 && eventLog.length > 0) publishEvents()
  return eventSnapshot
}

export function simulateCreateTask(title?: string): Task {
  const task: Task = {
    id: `t${++nextTaskId}`,
    title: title ?? `实时任务 ${nextTaskId}`,
    completed: false,
    updatedAt: Date.now(),
  }
  tasks = [task, ...tasks]
  emitEvent({
    id: ++nextEventId,
    type: 'task.created',
    payload: structuredClone(task),
    sentAt: Date.now(),
  })
  return structuredClone(task)
}

export function simulateToggleTask(id?: string): Task | null {
  const target = id ? tasks.find((task) => task.id === id) : tasks[0]
  if (!target) return null
  const next: Task = { ...target, completed: !target.completed, updatedAt: Date.now() }
  tasks = tasks.map((task) => (task.id === next.id ? next : task))
  emitEvent({
    id: ++nextEventId,
    type: 'task.updated',
    payload: structuredClone(next),
    sentAt: Date.now(),
  })
  return structuredClone(next)
}

export function simulateDeleteTask(id?: string): string | null {
  const target = id ? tasks.find((task) => task.id === id) : tasks[tasks.length - 1]
  if (!target) return null
  tasks = tasks.filter((task) => task.id !== target.id)
  emitEvent({
    id: ++nextEventId,
    type: 'task.deleted',
    payload: { id: target.id },
    sentAt: Date.now(),
  })
  return target.id
}

// 重复广播上一条事件（新的 event id，相同的 payload）：用于验证缓存补丁幂等。
export function simulateDuplicateLastEvent(): RealtimeEvent | null {
  const last = eventLog[eventLog.length - 1]
  if (!last) return null
  const duplicate = {
    ...last,
    id: ++nextEventId,
    sentAt: Date.now(),
  } as RealtimeEvent
  emitEvent(duplicate)
  return duplicate
}

// 模拟乱序/旧版本事件：payload.updatedAt 比当前值旧，缓存应按版本忽略。
export function simulateStaleUpdate(id?: string): RealtimeEvent | null {
  const target = id ? tasks.find((task) => task.id === id) : tasks[0]
  if (!target) return null
  const stale: Task = {
    ...target,
    title: `${target.title}（旧版本）`,
    updatedAt: target.updatedAt - 60_000,
  }
  const event: RealtimeEvent = {
    id: ++nextEventId,
    type: 'task.updated',
    payload: structuredClone(stale),
    sentAt: Date.now(),
  }
  emitEvent(event)
  return event
}

function subscribeServer(lastEventId: string, send: (event: RealtimeEvent) => void) {
  const parsed = Number(lastEventId)
  const lastId = Number.isFinite(parsed) ? parsed : 0
  for (const event of eventLog) {
    if (event.id > lastId) send(event)
  }
  subscribers.add(send)
  return () => {
    subscribers.delete(send)
  }
}

export class MockEventSource extends EventTarget {
  static readonly CONNECTING = 0
  static readonly OPEN = 1
  static readonly CLOSED = 2

  readyState = MockEventSource.CONNECTING
  onopen: ((event: Event) => void) | null = null
  onerror: ((event: Event) => void) | null = null
  onmessage: ((event: MessageEvent) => void) | null = null

  private closed = false
  private lastEventId = ''
  private attempt = 0
  private connectTimer: ReturnType<typeof setTimeout> | null = null
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null
  private unsubscribe: (() => void) | null = null
  private connection: { drop: () => void } | null = null

  constructor() {
    super()
    this.scheduleInitialConnect()
  }

  private scheduleInitialConnect() {
    if (this.closed) return
    this.connectTimer = setTimeout(() => {
      this.connectTimer = null
      this.tryConnect()
    }, CONNECT_LATENCY_MS)
  }

  private tryConnect() {
    if (this.closed) return

    if (!serverOnline) {
      this.handleConnectionLost()
      return
    }

    this.readyState = MockEventSource.OPEN
    this.attempt = 0

    const openEvent = new Event('open')
    this.dispatchEvent(openEvent)
    this.onopen?.(openEvent)

    const connection = { drop: () => this.handleConnectionLost() }
    this.connection = connection
    activeConnections.add(connection)
    this.unsubscribe = subscribeServer(this.lastEventId, (event) => this.handleEvent(event))
  }

  private handleEvent(event: RealtimeEvent) {
    if (this.closed) return
    this.lastEventId = String(event.id)
    const messageEvent = new MessageEvent(event.type, {
      data: JSON.stringify(event.payload),
      lastEventId: String(event.id),
      origin: 'mock://realtime',
    })
    this.dispatchEvent(messageEvent)
  }

  private handleConnectionLost() {
    if (this.closed) return

    this.unsubscribe?.()
    this.unsubscribe = null
    if (this.connection) {
      activeConnections.delete(this.connection)
      this.connection = null
    }

    this.readyState = MockEventSource.CONNECTING
    const errorEvent = new Event('error')
    this.dispatchEvent(errorEvent)
    this.onerror?.(errorEvent)
    this.scheduleReconnect()
  }

  private scheduleReconnect() {
    if (this.closed) return

    const backoff = Math.min(RECONNECT_CAP_MS, RECONNECT_BASE_MS * 2 ** this.attempt)
    const jittered = backoff * (0.8 + Math.random() * 0.4)
    this.attempt += 1

    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null
      this.tryConnect()
    }, jittered)
  }

  close() {
    if (this.closed) return
    this.closed = true
    this.readyState = MockEventSource.CLOSED

    if (this.connectTimer) {
      clearTimeout(this.connectTimer)
      this.connectTimer = null
    }
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }
    this.unsubscribe?.()
    this.unsubscribe = null
    if (this.connection) {
      activeConnections.delete(this.connection)
      this.connection = null
    }
  }
}

export function createMockEventSource() {
  return new MockEventSource()
}
