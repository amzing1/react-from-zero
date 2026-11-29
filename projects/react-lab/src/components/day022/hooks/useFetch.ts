import { useCallback, useEffect, useEffectEvent, useState } from 'react'

export type Fetcher<T> = (signal: AbortSignal) => Promise<T>

async function defaultFetcher<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return (await response.json()) as T
}

/**
 * 最小可用请求 Hook。
 * - url 是依赖键：url 变化会重新请求
 * - 传入的 fetcher 只在 Effect 内调用，用 Effect Event 读最新值，不会因内联函数每次 render 重跑
 * - fetcher 自身变化不会触发重新请求；需要重试请调用 refetch 或改变 url
 */
export function useFetch<T>(url: string, fetcher?: Fetcher<T>) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [loading, setLoading] = useState(true)
  const [version, setVersion] = useState(0)

  const runFetcher = useEffectEvent((signal: AbortSignal) => {
    return fetcher ? fetcher(signal) : defaultFetcher<T>(url, signal)
  })

  useEffect(() => {
    const controller = new AbortController()
    let ignore = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const json = await runFetcher(controller.signal)
        if (!ignore) setData(json)
      } catch (cause) {
        const isAbort =
          cause instanceof DOMException && cause.name === 'AbortError'
        if (!ignore && !isAbort) {
          setError(cause instanceof Error ? cause : new Error(String(cause)))
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()
    return () => {
      ignore = true
      controller.abort()
    }
  }, [url, version])

  const refetch = useCallback(() => setVersion((v) => v + 1), [])
  return { data, error, loading, refetch }
}
