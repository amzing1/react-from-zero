import type { TaskReducer, TaskStatus } from './types'

export function nextStatus(status: TaskStatus): TaskStatus {
  switch (status) {
    case 'todo':
      return 'doing'
    case 'doing':
    case 'done':
      return 'done'
  }
}

export const taskReducer: TaskReducer = (state, action) => {
  switch (action.type) {
    case 'CREATE_TASK':
      return [...state, action.task]
    case 'DELETE_TASK':
      return state.some((task) => task.id === action.id)
        ? state.filter((task) => task.id !== action.id)
        : state
    case 'UPDATE_TASK':
      return state.some((task) => task.id === action.id)
        ? state.map((task) =>
            task.id === action.id ? { ...task, ...action.changes } : task,
          )
        : state
    case 'ADVANCED_TASK': {
      const target = state.find((task) => task.id === action.id)
      if (!target || target.status === 'done') {
        return state
      }
      return state.map((task) =>
        task.id === action.id
          ? { ...task, status: nextStatus(task.status) }
          : task,
      )
    }
    default: {
      const exhaustive: never = action
      return exhaustive
    }
  }
}
