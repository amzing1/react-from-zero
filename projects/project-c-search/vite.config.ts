import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { USERS } from './src/data/users.ts'

/**
 * 本地 mock API：真实走 fetch，支持 AbortSignal。
 *
 * 故意让短 query 的响应更慢（1 字符 900ms / 2 字符 600ms / 3+ 字符 300ms），
 * 这样快速输入时能观察到「旧请求后返回」的竞态；用 AbortController 取消后不会覆盖新结果。
 * 生产 API 不会这样设计，这里只用于教学演示。
 */
function mockUserSearch(): Plugin {
  const handler = (req: IncomingMessage, res: ServerResponse) => {
    const url = new URL(req.url ?? '/', 'http://localhost')
    const query = (url.searchParams.get('q') ?? '').trim().toLowerCase()
    const shouldFail = url.searchParams.get('fail') === '1'
    const delay = 300 + Math.max(0, 3 - query.length) * 300

    setTimeout(() => {
      res.setHeader('Content-Type', 'application/json')

      if (shouldFail) {
        res.statusCode = 500
        res.end(JSON.stringify({ message: '模拟服务错误：请稍后重试' }))
        return
      }

      const items = USERS.filter((user) => {
        const haystack = [
          user.name,
          user.email,
          user.role,
          user.city,
          ...user.tags,
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(query)
      })

      res.statusCode = 200
      res.end(JSON.stringify({ items, total: items.length, query }))
    }, delay)
  }

  return {
    name: 'mock-user-search',
    configureServer(server) {
      server.middlewares.use('/api/users', handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/users', handler)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), mockUserSearch()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: true,
    restoreMocks: true,
  },
})
