import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'
import CacheLifcycleLab from './CacheLifecycleLab'

// 实验用 QueryClient：gcTime 缩短到 10s 便于观察，retry 默认 0 避免等待。
// 生产默认值：staleTime 0、gcTime 5 分钟、retry 3。
const Day049Demo = () => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 0,
            gcTime: 10_000,
            retry: 0,
          },
        },
      }),
  )

  return (
    <QueryClientProvider client={queryClient}>
      <CacheLifcycleLab />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default Day049Demo
