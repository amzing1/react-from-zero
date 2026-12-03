export type User = {
  id: string
  name: string
  email: string
  role: string
  city: string
  tags: string[]
}

export type SearchResponse = {
  items: User[]
  total: number
  query: string
}

export type SearchState =
  | { status: 'idle' }
  | { status: 'loading'; query: string }
  | { status: 'success'; query: string; users: User[] }
  | { status: 'error'; query: string; message: string }
