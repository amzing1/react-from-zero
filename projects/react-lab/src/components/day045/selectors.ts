import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from './store'

export const selectAllTasks = (state: RootState) => state.tasks.items
export const selectFilter = (state: RootState) => state.tasks.filter
export const selectStatus = (state: RootState) => state.tasks.status
export const selectError = (state: RootState) => state.tasks.error

export const selectVisibleTasks = createSelector(
  [selectAllTasks, selectFilter],
  (tasks, filter) => {
    if (filter === 'all') return tasks
    return tasks.filter((task) => (filter === 'done' ? task.done : !task.done))
  },
)

export const selectStats = createSelector([selectAllTasks], (tasks) => ({
  total: tasks.length,
  done: tasks.filter((task) => task.done).length,
}))
