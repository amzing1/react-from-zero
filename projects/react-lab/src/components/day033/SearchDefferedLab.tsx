import { useDeferredValue, useState } from 'react'
import Search from './Search'
import Result from './Result'

const SearchDefferedLab = () => {
  const [value, setValue] = useState('')
  const deferredQuery = useDeferredValue(value)
  const isStale = value !== deferredQuery

  const handleChange = (v: string) => {
    setValue(v)
  }

  return (
    <div>
      <Search value={value} onChange={handleChange} />
      {isStale && <p>结果更新中</p>}
      <Result query={deferredQuery} />
    </div>
  )
}

export default SearchDefferedLab
