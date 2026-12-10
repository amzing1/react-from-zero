import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'
import { fetchTasks } from './tasksThunks'
import type { Filter, Task, TasksState } from './types'

const initialState: TasksState = {
  items: [],
  filter: 'all',
  status: 'idle',
  error: null,
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    taskAdded: {
      reducer(state, action: PayloadAction<Task>) {
        state.items.push(action.payload)
      },
      prepare(title: string) {
        return { payload: { id: nanoid(), title, done: false } }
      },
    },
    taskToggled(state, action: PayloadAction<string>) {
      const task = state.items.find((item) => item.id === action.payload)
      if (task) task.done = !task.done
    },
    taskRemoved(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    filterChanged(state, action: PayloadAction<Filter>) {
      state.filter = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        if (action.meta.aborted) return
        state.status = 'failed'
        state.error = action.payload ?? action.error.message ?? '加载失败'
      })
  },
})

export const { taskAdded, taskToggled, taskRemoved, filterChanged } =
  tasksSlice.actions
export default tasksSlice.reducer
