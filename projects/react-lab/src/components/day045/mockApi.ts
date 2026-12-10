import { nanoid } from '@reduxjs/toolkit'
import type { Task } from './types'

const TASK_DELAY_MS = 600

function createAbortError() {
  return new DOMException('Aborted', 'AbortError')
}

function delay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(createAbortError())
      return
    }

    let timer: number | undefined
    const onAbort = () => {
      if (timer !== undefined) window.clearTimeout(timer)
      reject(createAbortError())
    }

    timer = window.setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)

    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

function cloneTasks(tasks: Task[]): Task[] {
  return tasks.map((task) => ({ ...task }))
}

// —— createAsyncThunk 用的模拟接口 ——
let thunkTasks: Task[] = [
  { id: 't1', title: '读懂 createSlice 与 Immer', done: true },
  { id: 't2', title: '把任务应用迁移到 RTK', done: false },
  { id: 't3', title: '整理 RTK Query 缓存笔记', done: false },
]

export async function mockFetchTasks(
  signal?: AbortSignal,
  fail = false,
): Promise<Task[]> {
  await delay(TASK_DELAY_MS, signal)
  if (fail) throw new Error('模拟网络错误（500）')
  return cloneTasks(thunkTasks)
}

// —— RTK Query 用的模拟接口（独立数据源，避免两个 Lab 互相干扰） ——
let queryTasks: Task[] = [
  { id: 'q1', title: 'RTK Query：同 key 请求去重', done: false },
  { id: 'q2', title: 'RTK Query：mutation 后 tags 失效', done: false },
]
let queryRequestCount = 0

export const getQueryRequestCount = () => queryRequestCount

export async function mockQueryFetchTasks(): Promise<Task[]> {
  queryRequestCount += 1
  await delay(TASK_DELAY_MS)
  return cloneTasks(queryTasks)
}

export async function mockQueryAddTask(title: string): Promise<Task> {
  await delay(300)
  const task: Task = { id: nanoid(), title, done: false }
  queryTasks = [task, ...queryTasks]
  return { ...task }
}
