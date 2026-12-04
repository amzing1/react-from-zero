import { useState } from 'react'
import Search from './Search'
import Result from './Result'

const SearchTransitionLab = () => {
  const [value, setValue] = useState('')

  const handleChange = (v: string) => {
    setValue(v)
  }

  return (
    <div>
      <Search value={value} onChange={handleChange} />
      <Result query={value} />
    </div>
  )
}

export default SearchTransitionLab
