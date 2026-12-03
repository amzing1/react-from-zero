import type { SearchResponse } from '@/types'

export class ApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export const isAbortError = (error: unknown): boolean =>
  error instanceof Error && error.name === 'AbortError'

export async function searchUsers(
  query: string,
  signal: AbortSignal,
  options: { fail?: boolean } = {},
): Promise<SearchResponse> {
  const params = new URLSearchParams({ q: query })
  if (options.fail) {
    params.set('fail', '1')
  }

  const response = await fetch(`/api/users?${params.toString()}`, { signal })

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as {
      message?: string
    } | null
    throw new ApiError(
      body?.message ?? `请求失败（${response.status}）`,
      response.status,
    )
  }

  return (await response.json()) as SearchResponse
}
