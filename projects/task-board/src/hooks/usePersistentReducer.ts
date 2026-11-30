import { useEffect, useReducer, type Dispatch } from 'react'

export const usePersistentReducer = <S, A>(
  reducer: (state: S, action: A) => S,
  key: string,
  seed: S,
  parse: (value: unknown) => value is S,
): [S, Dispatch<A>] => {
  const [data, dispatch] = useReducer(reducer, seed, (seed) => {
    let res: S | null = null
    try {
      const raw = localStorage.getItem(key)
      if (raw) {
        const value = JSON.parse(raw)
        if (parse(value)) {
          res = value
        }
      }
    } catch (error) {
      console.error(error)
      res = null
    }
    return res ?? seed
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch (error) {
      console.error(error)
    }
  }, [data, key])

  return [data, dispatch]
}
