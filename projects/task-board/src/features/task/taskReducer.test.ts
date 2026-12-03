import { describe, expect, it } from 'vitest'
import { taskReducer } from './TaskContext'
import type { Task } from './types'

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

describe('taskReducer', () => {
  it('CREATE_TASK 追加任务并返回新数组', () => {
    const prev = [makeTask()]
    const created = makeTask({ id: 't2', title: '任务 2' })

    const next = taskReducer(prev, { type: 'CREATE_TASK', task: created })

    expect(next).not.toBe(prev)
    expect(next).toHaveLength(2)
    expect(next[0]).toBe(prev[0])
    expect(next[1]).toBe(created)
    expect(prev).toHaveLength(1)
  })

  it('UPDATE_TASK 只替换目标任务，未知 id 返回原 state', () => {
    const target = makeTask()
    const other = makeTask({ id: 't2', title: '任务 2' })
    const prev = [target, other]

    const next = taskReducer(prev, {
      type: 'UPDATE_TASK',
      id: 't1',
      changes: {
        title: '任务 1-已更新',
        desc: '新描述',
        priority: 'high',
        dueDate: '2026-12-31',
      },
    })

    expect(next).not.toBe(prev)
    expect(next[0]).toMatchObject({
      id: 't1',
      title: '任务 1-已更新',
      desc: '新描述',
      priority: 'high',
      dueDate: '2026-12-31',
    })
    expect(next[1]).toBe(other)
    expect(target.title).toBe('任务 1')
    expect(prev).toHaveLength(2)

    const unchanged = taskReducer(prev, {
      type: 'UPDATE_TASK',
      id: 'missing',
      changes: {
        title: '不会生效',
        desc: '',
        priority: 'low',
        dueDate: null,
      },
    })
    expect(unchanged).toBe(prev)
  })

  it('DELETE_TASK 删除目标任务，未知 id 返回原 state', () => {
    const keep = makeTask({ id: 't2', title: '任务 2' })
    const prev = [makeTask(), keep]

    const next = taskReducer(prev, { type: 'DELETE_TASK', id: 't1' })

    expect(next).not.toBe(prev)
    expect(next).toHaveLength(1)
    expect(next[0]).toBe(keep)
    expect(prev).toHaveLength(2)
    expect(taskReducer(prev, { type: 'DELETE_TASK', id: 'missing' })).toBe(prev)
  })

  it.each([
    ['todo', 'doing'],
    ['doing', 'done'],
    ['done', 'done'],
  ] as const)('ADVANCED_TASK: %s -> %s', (from, to) => {
    const state = [makeTask({ status: from })]

    const next = taskReducer(state, { type: 'ADVANCED_TASK', id: 't1' })

    expect(next[0]).toMatchObject({ status: to })
  })

  it('ADVANCED_TASK 在 done 或未知 id 时返回原 state', () => {
    const doneState = [makeTask({ status: 'done' })]
    expect(
      taskReducer(doneState, { type: 'ADVANCED_TASK', id: 't1' }),
    ).toBe(doneState)

    const todoState = [makeTask()]
    expect(
      taskReducer(todoState, { type: 'ADVANCED_TASK', id: 'missing' }),
    ).toBe(todoState)
  })

  it('是纯函数：同输入同结果，且不修改原 state', () => {
    const state = [makeTask(), makeTask({ id: 't2', status: 'doing' })]
    const action = { type: 'ADVANCED_TASK', id: 't1' } as const
    const snapshot = structuredClone(state)

    const first = taskReducer(state, action)
    const second = taskReducer(state, action)

    expect(first).toEqual(second)
    expect(state).toEqual(snapshot)
  })
})
