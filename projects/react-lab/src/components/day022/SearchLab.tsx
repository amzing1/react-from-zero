import { useState } from 'react'
import { useUserSearch } from './hooks/useUserSearch'

const SearchLab = () => {
  const [query, setQuery] = useState('')
  const { debouncedQuery, data, error, loading } = useUserSearch(query)

  return (
    <section>
      <h3>组合：useUserSearch</h3>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="搜索 Alice / Bob / Carol / David / Eve"
      />
      <p>
        query = {query || '（空）'}，debounced = {debouncedQuery || '（空）'}
      </p>
      {loading && <p>loading...</p>}
      {error && <p>error: {error.message}</p>}
      {data?.map((user) => (
        <p key={user.id}>
          {user.name} - {user.role}
        </p>
      ))}
      {!loading && !error && data?.length === 0 && <p>没有匹配结果</p>}
    </section>
  )
}

export default SearchLab
