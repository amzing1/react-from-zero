export interface User {
  id: string
  name: string
  role: string
}

const USERS: User[] = [
  { id: '1', name: 'Alice', role: 'Frontend' },
  { id: '2', name: 'Bob', role: 'Backend' },
  { id: '3', name: 'Carol', role: 'Product' },
  { id: '4', name: 'David', role: 'Designer' },
  { id: '5', name: 'Eve', role: 'QA' },
]

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'))
      return
    }

    const timer = window.setTimeout(() => {
      signal?.removeEventListener('abort', handleAbort)
      resolve()
    }, ms)

    function handleAbort() {
      window.clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    }

    signal?.addEventListener('abort', handleAbort, { once: true })
  })
}

export async function fetchUser(
  id: string,
  signal?: AbortSignal,
): Promise<User> {
  console.log(`[mockApi] fetchUser(${id}) start`)
  await wait(id === '1' ? 2000 : id === '2' ? 500 : 800, signal)
  console.log(`[mockApi] fetchUser(${id}) done`)

  if (id === '3') throw new Error('模拟失败：用户 3 请求失败')
  const user = USERS.find((item) => item.id === id)
  if (!user) throw new Error(`用户 ${id} 不存在`)
  return user
}

export async function searchUsers(
  query: string,
  signal?: AbortSignal,
): Promise<User[]> {
  await wait(400, signal)
  const keyword = query.trim().toLowerCase()
  if (!keyword) return []
  return USERS.filter((user) => user.name.toLowerCase().includes(keyword))
}
