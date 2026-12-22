import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'
import EventLog from './EventLog'
import RealtimeLab from './RealtimeLab'
import ServerControlBar from './ServerControlBar'

// 实验用 QueryClient：staleTime 30s，retry 0，聚焦不重取。
const Day053Demo = () => {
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
      <div className="flex flex-col gap-4">
        <ServerControlBar />
        <RealtimeLab />
        <EventLog />
      </div>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default Day053Demo
