import type { HttpClient } from './client'
import { ApiError } from './errors'

export type TaskFilter = 'all' | 'active' | 'done'

// DTO：服务端契约（snake_case、0|1、ISO 字符串），只在 API 模块内部使用。
type TaskDto = {
  id: string
  title: string
  completed: 0 | 1
  updated_at: string
}

// 领域模型：UI 消费的形状。
export type Task = {
  id: string
  title: string
  completed: boolean
  updatedAt: number
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function isTaskDto(value: unknown): value is TaskDto {
  if (!isRecord(value)) return false
  if (typeof value.id !== 'string' || value.id.length === 0) return false
  if (typeof value.title !== 'string') return false
  if (value.completed !== 0 && value.completed !== 1) return false
  if (typeof value.updated_at !== 'string') return false
  return Number.isFinite(Date.parse(value.updated_at))
}

export function toTask(dto: TaskDto): Task {
  return {
    id: dto.id,
    title: dto.title,
    completed: dto.completed === 1,
    updatedAt: Date.parse(dto.updated_at),
  }
}

function parseTaskDto(value: unknown): TaskDto {
  if (!isTaskDto(value)) {
    throw new ApiError({
      kind: 'contract',
      message: '任务 DTO 校验失败',
      retryable: false,
      details: { value },
    })
  }
  return value
}

function parseTaskDtoList(value: unknown): TaskDto[] {
  if (!Array.isArray(value)) {
    throw new ApiError({
      kind: 'contract',
      message: '任务列表 DTO 不是数组',
      retryable: false,
      details: { value },
    })
  }

  return value.map((item, index) => {
    if (!isTaskDto(item)) {
      throw new ApiError({
        kind: 'contract',
        message: '任务列表 DTO 校验失败',
        retryable: false,
        details: { index, value: item },
      })
    }
    return item
  })
}

export function createTasksApi(client: HttpClient) {
  return {
    async list(filter: TaskFilter, signal?: AbortSignal): Promise<Task[]> {
      const query = new URLSearchParams({ filter }).toString()
      const data = await client<unknown>(`/tasks?${query}`, { signal })
      return parseTaskDtoList(data).map(toTask)
    },

    async detail(id: string, signal?: AbortSignal): Promise<Task> {
      const data = await client<unknown>(`/tasks/${encodeURIComponent(id)}`, { signal })
      return toTask(parseTaskDto(data))
    },

    async create(input: { title: string }, signal?: AbortSignal): Promise<Task> {
      const data = await client<unknown>('/tasks', {
        method: 'POST',
        body: input,
        signal,
      })
      return toTask(parseTaskDto(data))
    },
  }
}

export type TasksApi = ReturnType<typeof createTasksApi>
