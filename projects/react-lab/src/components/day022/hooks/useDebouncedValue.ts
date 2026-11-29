import { useEffect, useState } from 'react'

export const useDebouncedValue = <T>(query: T, delay: number) => {
  const [dbQuery, setDbQuery] = useState<T>(query)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDbQuery(query)
    }, delay)
    return () => {
      clearTimeout(timer)
    }
  }, [query, delay])

  return dbQuery
}
