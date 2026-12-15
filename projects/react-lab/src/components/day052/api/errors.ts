export type ApiErrorKind =
  | 'abort'
  | 'timeout'
  | 'network'
  | 'http'
  | 'business'
  | 'parse'
  | 'contract'
  | 'unknown'

export type ApiErrorInit = {
  kind: ApiErrorKind
  message: string
  status?: number
  code?: string
  details?: unknown
  requestId?: string
  retryable?: boolean
  cause?: unknown
}

const DEFAULT_RETRYABLE: Record<ApiErrorKind, boolean> = {
  abort: false,
  timeout: true,
  network: true,
  http: false, // 4xx 默认不重试；5xx 由 client 显式传 retryable: true
  business: false,
  parse: false,
  contract: false,
  unknown: false,
}

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  readonly status?: number
  readonly code?: string
  readonly details?: unknown
  readonly requestId?: string
  readonly retryable: boolean

  constructor(init: ApiErrorInit) {
    super(init.message)
    this.name = 'ApiError'
    this.kind = init.kind
    this.status = init.status
    this.code = init.code
    this.details = init.details
    this.requestId = init.requestId
    this.retryable = init.retryable ?? DEFAULT_RETRYABLE[init.kind]
    this.cause = init.cause
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

export function isRetryable(error: unknown): boolean {
  return isApiError(error) && error.retryable
}
