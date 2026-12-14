// TODO(day051): 实现 SSR 水合模拟实验。

import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
  QueryClientProvider,
  useQuery,
  type DehydratedState,
} from '@tanstack/react-query'
import { fetchTaskList, setFailNextRequest } from './api'
import { useState } from 'react'

const HydratedTaskList = () => {
  const query = useQuery({
    queryKey: ['tasks', 'list'],
    queryFn: ({ signal }) => fetchTaskList(signal),
  })

  return (
    <div>
      <div className="flex items-center gap-2">
        <div>isPending: {query.isPending.toString()}</div>
        <div>isStale: {query.isStale.toString()}</div>
        <div>isFetching: {query.isFetching.toString()}</div>
        <div>updateAt: {new Date(query.dataUpdatedAt).toDateString()}</div>
      </div>
      {query.data?.map((v) => (
        <div className="flex gap-2" key={v.id}>
          {v.title}
          <span>{new Date(v.updatedAt).toDateString()}</span>
        </div>
      ))}
    </div>
  )
}
const HydrationLab = () => {
  const [hydrated, setHydrated] = useState<{
    client: QueryClient
    state: DehydratedState
  } | null>(null)
  const simulateServerRender = async (clientStaleTime: number) => {
    const serverClient = new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 60_000,
        },
      },
    })

    try {
      await serverClient.query({
        queryKey: ['tasks', 'list'],
        queryFn: ({ signal }) => fetchTaskList(signal),
      })
    } catch (error) {
      console.log('hydrate error', error)
    }

    const state = dehydrate(serverClient)

    const clientClient = new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: clientStaleTime,
        },
      },
    })

    setHydrated({
      client: clientClient,
      state,
    })
  }
  return (
    <section>
      <div>
        <button onClick={() => simulateServerRender(0)}>simulate</button>
        <button onClick={() => simulateServerRender(60_000)}>simulate2</button>
        <button onClick={() => setFailNextRequest()}>fail next request</button>
      </div>
      {hydrated && (
        <QueryClientProvider client={hydrated.client}>
          <HydrationBoundary state={hydrated.state}>
            <HydratedTaskList />
            {hydrated.state.queries.map((q) => (
              <div key={q.queryHash}>
                {JSON.stringify(q.queryKey)} · {q.state.status} ·{' '}
                {new Date(q.state.dataUpdatedAt).toLocaleTimeString()} · data:{' '}
                {q.state.data ? 'yes' : 'no'}
              </div>
            ))}
          </HydrationBoundary>
        </QueryClientProvider>
      )}
    </section>
  )
}

export default HydrationLab
