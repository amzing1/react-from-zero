import { create } from 'zustand'
import type { Task, TaskAction, TaskPatch } from './types'
import { taskReducer } from './taskReducer'
import { createJSONStorage, persist } from 'zustand/middleware'
import { parseTasks, STORAGE_KEY } from './taskStorage'
import { mockTasks } from './data/seedTasks'
import type { StateStorage } from 'zustand/middleware'

type TaskStore = {
  tasks: Task[]
  addTask: (task: Task) => void
  removeTask: (id: string) => void
  updateTask: (id: string, changes: TaskPatch) => void
  advanceTask: (id: string) => void
}

const legacyAwareStorage: StateStorage = {
  getItem: (name) => {
    const raw = localStorage.getItem(name)
    if (!raw) return null
    try {
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        // 旧版裸数组 → 补上包装和 version 0，migrate 才会被触发
        return JSON.stringify({ state: { tasks: parsed }, version: 0 })
      }
      return raw
    } catch {
      return null
    }
  },
  setItem: (name, value) => localStorage.setItem(name, value),
  removeItem: (name) => localStorage.removeItem(name),
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: mockTasks,
      addTask: (task) => {
        const action: TaskAction = {
          type: 'CREATE_TASK',
          task,
        }
        set((prev) => {
          const tasks = taskReducer(prev.tasks, action)
          return tasks === prev.tasks ? prev : { tasks }
        })
      },
      removeTask: (id) => {
        const action: TaskAction = {
          type: 'DELETE_TASK',
          id,
        }
        set((prev) => {
          const tasks = taskReducer(prev.tasks, action)
          return tasks === prev.tasks ? prev : { tasks }
        })
      },
      updateTask: (id, changes) => {
        const action: TaskAction = {
          type: 'UPDATE_TASK',
          id,
          changes,
        }
        set((prev) => {
          const tasks = taskReducer(prev.tasks, action)
          return tasks === prev.tasks ? prev : { tasks }
        })
      },
      advanceTask: (id) => {
        const action: TaskAction = {
          type: 'ADVANCED_TASK',
          id,
        }
        set((prev) => {
          const tasks = taskReducer(prev.tasks, action)
          return tasks === prev.tasks ? prev : { tasks }
        })
      },
    }),
    {
      name: STORAGE_KEY,
      version: 2,
      storage: createJSONStorage(() => legacyAwareStorage),
      partialize: (s) => ({ tasks: s.tasks }),
      migrate: (persisted, version) => {
        if (version < 2) {
          const old = persisted as { tasks?: unknown }
          return { tasks: parseTasks(old.tasks) ? old.tasks : mockTasks }
        }
        return persisted as { tasks: Task[] }
      },
      merge: (persisted, current) => {
        const tasks = (persisted as { tasks?: unknown })?.tasks
        return parseTasks(tasks) ? { ...current, tasks } : current
      },
      onRehydrateStorage: () => (_, error) => {
        if (error) console.error('rehydrate failed', error)
      },
    },
  ),
)
