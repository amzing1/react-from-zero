import { createBrowserRouter, redirect } from 'react-router'
import { fetchHeader, fetchStats } from './api'
import {
  InitialFallback,
  NotFound,
  RootLayout,
  RouteError,
} from './RouteLayout'
import { TaskDetail, TaskList, TasksLayout } from './TaskPages'
import {
  createTaskAction,
  taskLoader,
  tasksLoader,
  toggleTaskAction,
} from './taskRoutes'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    loader: fetchHeader,
    ErrorBoundary: RouteError,
    HydrateFallback: InitialFallback,
    children: [
      { index: true, loader: () => redirect('/tasks') },
      {
        path: 'tasks',
        Component: TasksLayout,
        children: [
          {
            index: true,
            Component: TaskList,
            loader: tasksLoader,
            action: createTaskAction,
            ErrorBoundary: RouteError,
          },
          {
            path: ':taskId',
            Component: TaskDetail,
            loader: taskLoader,
            action: toggleTaskAction,
            ErrorBoundary: RouteError,
          },
        ],
      },
      {
        path: 'stats',
        lazy: async () => {
          const { default: Component } = await import('./StatsRoute')
          return { Component, loader: fetchStats }
        },
      },
      { path: '*', Component: NotFound },
    ],
  },
])
