import { useCallback, useState } from 'react'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import { useDebouncedCallback } from './hooks/useDebouncedCallback'

const LIST = [
  '1',
  '1_1',
  '1_2',
  '1_3',
  '2',
  '2_1',
  '2_2',
  '2_3',
  '3',
  '3_1',
  '3_2',
  '3_3',
]

const DebounceLab = () => {
  const [query, setQuery] = useState('')
  const dbQuery = useDebouncedValue(query, 300)

  const filterList = dbQuery.length
    ? LIST.filter((v) => v.includes(dbQuery))
    : LIST

  const handleChange = useCallback((value: string) => {
    setQuery(value)
  }, [])

  const log = () => {
    console.log('xixi')
  }
  const dbLog = useDebouncedCallback(log, 300)
  const handlechange2 = (value: string) => {
    setQuery(value)
    dbLog()
  }

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <input value={query} onChange={(e) => handleChange(e.target.value)} />
      <input value={query} onChange={(e) => handlechange2(e.target.value)} />

      {filterList.map((v) => (
        <p key={v}>{v}</p>
      ))}
    </div>
  )
}
export default DebounceLab
