import {
  isRouteErrorResponse,
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useLoaderData,
  useNavigation,
  useRouteError,
} from 'react-router'
import type { fetchHeader } from './api'
import RequestLog from './RequestLog'

export function RootLayout() {
  const header = useLoaderData<typeof fetchHeader>()
  const navigation = useNavigation()
  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'font-bold underline' : 'underline'

  return (
    <div className="mx-auto max-w-3xl space-y-4 p-4">
      <header className="space-y-2">
        <h1>Day 055 · React Router 数据路由</h1>
        <p>
          {header.user} · 未完成任务：{header.pendingCount}
        </p>
        <nav className="flex gap-4">
          <NavLink className={navClass} to="/tasks">
            任务
          </NavLink>
          <NavLink className={navClass} to="/stats">
            统计
          </NavLink>
        </nav>
      </header>
      {navigation.state !== 'idle' && (
        <p role="status">
          {navigation.state === 'submitting' ? '正在提交…' : '正在加载页面…'}
        </p>
      )}
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
      <RequestLog />
    </div>
  )
}

export function InitialFallback() {
  return <p role="status">正在加载任务面板…</p>
}

export function RouteError() {
  const error = useRouteError()
  const status = isRouteErrorResponse(error) ? error.status : undefined
  const message = isRouteErrorResponse(error)
    ? typeof error.data === 'string'
      ? error.data
      : error.statusText
    : error instanceof Error
      ? error.message
      : '出现未知错误'

  return (
    <section>
      <h2>{status === 404 ? '404 · 任务不存在' : '页面加载失败'}</h2>
      <p role="alert">{message}</p>
      <Link className="underline" to="/tasks">
        返回列表
      </Link>
    </section>
  )
}

export function NotFound() {
  return (
    <section>
      <h2>404 · 页面不存在</h2>
      <Link className="underline" to="/tasks">
        返回列表
      </Link>
    </section>
  )
}
