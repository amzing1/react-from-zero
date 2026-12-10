export interface Task {
  id: string
  title: string
  done: boolean
}

export type Filter = 'all' | 'active' | 'done'

export type Status = 'idle' | 'loading' | 'succeeded' | 'failed'

export interface TasksState {
  items: Task[]
  filter: Filter
  status: Status
  error: string | null
}
