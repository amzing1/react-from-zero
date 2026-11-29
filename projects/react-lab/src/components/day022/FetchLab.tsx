import { useState } from 'react'
import { fetchUser, type User } from './api/mockApi'
import { useFetch } from './hooks/useFetch'

const IDS = ['1', '2', '3']

const UserPanel = ({ id }: { id: string }) => {
  const { data, error, loading, refetch } = useFetch<User>(
    `user:${id}`,
    (signal) => fetchUser(id, signal),
  )

  console.log('[UserPanel] render', { id, loading, data, error })

  if (loading) return <p>loading user {id}...</p>

  if (error) {
    return (
      <div>
        <p>error: {error.message}</p>
        <button onClick={refetch}>重试</button>
      </div>
    )
  }

  return (
    <div>
      <p>
        {data?.name} / {data?.role}
      </p>
      <button onClick={refetch}>重新请求</button>
    </div>
  )
}

const FetchLab = () => {
  const [id, setId] = useState('1')
  const [mounted, setMounted] = useState(true)

  return (
    <section>
      <h3>useFetch</h3>
      <div>
        {IDS.map((item) => (
          <button key={item} onClick={() => setId(item)} disabled={item === id}>
            user {item}
          </button>
        ))}
        <label>
          <input
            type="checkbox"
            checked={mounted}
            onChange={(event) => setMounted(event.target.checked)}
          />
          挂载面板
        </label>
      </div>
      {mounted ? <UserPanel id={id} /> : <p>面板已卸载（请求应被 abort）</p>}
      <p>
        观察：user 1 需要 2s，切到 user 2 时旧请求被 abort；user 3
        模拟失败，AbortError 不应显示成业务错误。
      </p>
    </section>
  )
}

export default FetchLab
