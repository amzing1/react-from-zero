import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'
import MutationLab from './MutationLab'
import InfiniteLab from './InfiniteLab'

// 实验用 QueryClient：写失败后不自动重试，便于观察回滚。
// 生产默认：query retry 3；mutation retry 0（mutation 默认就是 0）。
const Day050Demo = () => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 0,
            gcTime: 5 * 60_000,
            retry: 0,
          },
        },
      }),
  )

  return (
    <QueryClientProvider client={queryClient}>
      <MutationLab />
      <InfiniteLab />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default Day050Demo
