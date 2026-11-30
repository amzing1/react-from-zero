import type { Task, TaskStatus, TaskPriority } from './types'

const STORAGE_KEY = 'task-board:tasks:v1'


import { TASK_PRIORITIES, TASK_STATUSES } from './types'

const isTask = (value: unknown): value is Task => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const t = value as Record<string, unknown>
  return (
    typeof t.id === 'string' &&
    typeof t.title === 'string' &&
    typeof t.desc === 'string' &&
    (t.dueDate === null || typeof t.dueDate === 'string') &&
    typeof t.createdAt === 'string' &&
    TASK_STATUSES.includes(t.status as TaskStatus) &&
    TASK_PRIORITIES.includes(t.priority as TaskPriority)
  )
}

const parseTasks = (value: unknown): value is Task[] =>
  Array.isArray(value) && value.every(isTask)

export {
  STORAGE_KEY,
  isTask,
  parseTasks
}
