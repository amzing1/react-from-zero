import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'
import DependentLab from './DependentLab'
import HydrationLab from './HydrationLab'
import PrefetchLab from './PrefetchLab'

// 实验用 QueryClient：staleTime 30s，便于观察预取命中；
// retry 0 避免失败实验等待；gcTime 5 分钟。
const Day051Demo = () => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            gcTime: 5 * 60_000,
            retry: 0,
            refetchOnWindowFocus: false,
          },
        },
      }),
  )

  return (
    <QueryClientProvider client={queryClient}>
      <DependentLab />
      <PrefetchLab />
      <HydrationLab />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default Day051Demo
