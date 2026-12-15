import { ApiError } from './errors'

export type FetchLike = (
  input: RequestInfo | URL,
  init?: RequestInit,
) => Promise<Response>

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export type RequestOptions = {
  method?: HttpMethod
  body?: unknown
  signal?: AbortSignal
  headers?: Record<string, string>
  timeoutMs?: number
}

export type HttpClientConfig = {
  baseUrl: string
  fetchImpl?: FetchLike
  timeoutMs?: number
  getToken?: () => string | null | undefined
}

export type HttpClient = <T>(path: string, options?: RequestOptions) => Promise<T>

const DEFAULT_TIMEOUT_MS = 10_000

type ErrorPayload = {
  code?: string
  message?: string
  details?: unknown
  requestId?: string
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseJsonSafely(text: string): unknown {
  try {
    return JSON.parse(text) as unknown
  } catch {
    return undefined
  }
}

function normalizeErrorPayload(value: unknown): ErrorPayload {
  if (!isRecord(value)) return {}
  return {
    code: typeof value.code === 'string' ? value.code : undefined,
    message: typeof value.message === 'string' ? value.message : undefined,
    details: value.details,
    requestId: typeof value.requestId === 'string' ? value.requestId : undefined,
  }
}

function createRequestId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

function transportError(
  error: unknown,
  userSignal: AbortSignal | undefined,
  timeoutSignal: AbortSignal,
): ApiError {
  // 先判断超时：AbortSignal.any 合并后，只能通过源 signal 区分取消原因。
  if (timeoutSignal.aborted) {
    return new ApiError({
      kind: 'timeout',
      message: '请求超时，请重试',
      retryable: true,
      cause: error,
    })
  }
  if (
    userSignal?.aborted ||
    (error instanceof DOMException && error.name === 'AbortError')
  ) {
    return new ApiError({
      kind: 'abort',
      message: '请求已取消',
      retryable: false,
      cause: error,
    })
  }
  if (error instanceof ApiError) return error
  return new ApiError({
    kind: 'network',
    message: '网络异常，请检查网络连接',
    retryable: true,
    cause: error,
  })
}

async function toHttpError(response: Response, clientRequestId: string): Promise<ApiError> {
  let payload: ErrorPayload = {}
  try {
    const text = await response.text()
    if (text.trim() !== '') {
      payload = normalizeErrorPayload(parseJsonSafely(text))
    }
  } catch {
    // 错误体读取失败时退回状态码信息。
  }

  const fallbackMessage = `HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}`
  const message = payload.message ?? fallbackMessage
  const requestId = payload.requestId ?? clientRequestId
  const isServerError = response.status >= 500
  const hasBusinessPayload = payload.code !== undefined || payload.message !== undefined

  if (isServerError) {
    return new ApiError({
      kind: 'http',
      message,
      status: response.status,
      code: payload.code,
      details: payload.details,
      requestId,
      retryable: true,
    })
  }

  if (hasBusinessPayload) {
    return new ApiError({
      kind: 'business',
      message,
      status: response.status,
      code: payload.code,
      details: payload.details,
      requestId,
      retryable: false,
    })
  }

  return new ApiError({
    kind: 'http',
    message,
    status: response.status,
    code: payload.code,
    details: payload.details,
    requestId,
    retryable: false,
  })
}

export function createHttpClient(config: HttpClientConfig): HttpClient {
  const {
    baseUrl,
    fetchImpl = fetch,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    getToken,
  } = config

  return async function request<T>(
    path: string,
    options: RequestOptions = {},
  ): Promise<T> {
    const {
      method = 'GET',
      body,
      signal: userSignal,
      headers: extraHeaders,
      timeoutMs: requestTimeoutMs = timeoutMs,
    } = options

    const url = `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
    const requestId = createRequestId()
    const headers = new Headers({
      Accept: 'application/json',
      'X-Request-Id': requestId,
    })

    if (extraHeaders) {
      for (const [key, value] of Object.entries(extraHeaders)) {
        headers.set(key, value)
      }
    }

    const token = getToken?.()
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }

    let requestBody: string | undefined
    if (body !== undefined) {
      headers.set('Content-Type', 'application/json')
      requestBody = JSON.stringify(body)
    }

    const timeoutSignal = AbortSignal.timeout(requestTimeoutMs)
    const signal = userSignal
      ? AbortSignal.any([userSignal, timeoutSignal])
      : timeoutSignal

    let response: Response
    try {
      response = await fetchImpl(url, {
        method,
        headers,
        body: requestBody,
        signal,
      })
    } catch (error) {
      throw transportError(error, userSignal, timeoutSignal)
    }

    if (!response.ok) {
      throw await toHttpError(response, requestId)
    }

    if (response.status === 204) {
      return undefined as T
    }

    let text: string
    try {
      text = await response.text()
    } catch (error) {
      throw transportError(error, userSignal, timeoutSignal)
    }

    if (text.trim() === '') {
      return undefined as T
    }

    try {
      return JSON.parse(text) as T
    } catch (error) {
      throw new ApiError({
        kind: 'parse',
        message: '响应不是合法 JSON',
        retryable: false,
        cause: error,
      })
    }
  }
}
