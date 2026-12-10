import { createAsyncThunk } from '@reduxjs/toolkit'
import { mockFetchTasks } from './mockApi'
import type { RootState } from './store'
import type { Task } from './types'

interface FetchTasksArg {
  fail?: boolean
}

export const fetchTasks = createAsyncThunk<
  Task[],
  FetchTasksArg | undefined,
  { state: RootState; rejectValue: string }
>(
  'tasks/fetch',
  async (arg = {}, { signal, rejectWithValue }) => {
    try {
      return await mockFetchTasks(signal, arg.fail ?? false)
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') throw error
      return rejectWithValue(error instanceof Error ? error.message : '未知错误')
    }
  },
  {
    condition: (_, { getState }) => getState().tasks.status !== 'loading',
  },
)
