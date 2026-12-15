import { createMockFetch } from '../mockServer'
import { createHttpClient } from './client'
import { createTasksApi } from './tasks'

// 实验专用 client 实例：真实项目里 fetchImpl 用全局 fetch，
// baseUrl 来自环境变量，getToken 从 auth store / cookie 读取。
export const httpClient = createHttpClient({
  baseUrl: 'http://mock.local',
  fetchImpl: createMockFetch(),
  timeoutMs: 1_000,
  getToken: () => 'demo-token',
})

export const tasksApi = createTasksApi(httpClient)
