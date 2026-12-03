import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { usePersistentReducer } from './usePersistentReducer'
import { taskReducer } from '@/features/task/TaskContext'
import { parseTasks, STORAGE_KEY } from '@/features/task/taskStorage'
import type { Task } from '@/features/task/types'

const makeTask = (overrides: Partial<Task> = {}): Task => ({
  id: 't1',
  title: '任务 1',
  desc: '',
  status: 'todo',
  priority: 'low',
  dueDate: null,
  createdAt: '2026-12-02T00:00:00.000Z',
  ...overrides,
})

const setup = (seed: Task[]) =>
  renderHook(() =>
    usePersistentReducer(taskReducer, STORAGE_KEY, seed, parseTasks),
  )

describe('usePersistentReducer', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('从 localStorage 初始化', () => {
    const stored = [makeTask({ id: 'stored' })]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored))

    const { result } = setup([])

    expect(result.current[0]).toEqual(stored)
  })

  it('dispatch 后更新 state 并写入 localStorage', () => {
    const { result } = setup([makeTask()])

    act(() => {
      result.current[1]({ type: 'CREATE_TASK', task: makeTask({ id: 't2' }) })
    })

    expect(result.current[0]).toHaveLength(2)

    const written = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '[]',
    ) as Task[]
    expect(written).toHaveLength(2)
    expect(written[0]).toMatchObject({ id: 't1' })
    expect(written[1]).toMatchObject({ id: 't2' })
  })

  it('坏 JSON 回退 seed 并记录错误', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    localStorage.setItem(STORAGE_KEY, '{bad')

    const seed = [makeTask()]
    const { result } = setup(seed)

    expect(result.current[0]).toEqual(seed)
    expect(errorSpy).toHaveBeenCalled()
  })

  it('schema 不匹配时回退 seed', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([{ id: 'x' }]))

    const seed = [makeTask()]
    const { result } = setup(seed)

    expect(result.current[0]).toEqual(seed)
  })
})
