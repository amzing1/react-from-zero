import { useState, useTransition } from 'react'
import Search from './Search'
import Result from './Result'

const SearchTransitionLab = () => {
  const [isPending, startTransition] = useTransition()
  const [value, setValue] = useState('')
  const [query, setQuery] = useState('')

  const handleChange = (v: string) => {
    setValue(v)
    startTransition(() => {
      setQuery(v)
    })
  }

  return (
    <div>
      <Search value={value} onChange={handleChange} />
      {isPending && <p>计算中...</p>}
      <Result query={query} />
    </div>
  )
}

export default SearchTransitionLab
