import type { ReactNode } from 'react'

export type ListProps<T extends { id: string }> = {
  items: readonly T[]
  renderItem: (value: T) => ReactNode
  empty?: ReactNode
}

export type User = {
  id: string
  name: string
  email: string
}

export type Task = {
  id: string
  title: string
  status: 'done' | 'todo' | 'doing'
}
