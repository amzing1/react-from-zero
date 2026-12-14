import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'
import RequestLog from './RequestLog'
import TaskLab from './TaskLab'

// 实验用 QueryClient：retry 0，便于先观察每一类错误本身。
// 接入数据层后，在 queryOptions 里用 retry predicate 只重试可重试错误。
const Day052Demo = () => {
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
      <TaskLab />
      <RequestLog />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default Day052Demo
