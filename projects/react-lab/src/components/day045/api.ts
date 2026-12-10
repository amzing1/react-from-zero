import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import { mockQueryAddTask, mockQueryFetchTasks } from './mockApi'
import type { Task } from './types'

export const tasksApi = createApi({
  reducerPath: 'tasksApi',
  // 本地 mock 用 fakeBaseQuery；真实项目换成 fetchBaseQuery({ baseUrl })
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Task'],
  endpoints: (build) => ({
    getTasks: build.query<Task[], void>({
      queryFn: async () => ({ data: await mockQueryFetchTasks() }),
      providesTags: ['Task'],
    }),
    addTask: build.mutation<Task, string>({
      queryFn: async (title) => ({ data: await mockQueryAddTask(title) }),
      // 成功后让所有提供 'Task' 标签的 query 缓存失效并自动重取
      invalidatesTags: ['Task'],
    }),
  }),
})

export const { useGetTasksQuery, useAddTaskMutation } = tasksApi
