// TODO(day051): 实现 hover 预取实验。

import { useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchTaskDetail, fetchTaskList } from './api'
import { useState } from 'react'
import RequestLog from './RequestLog'

const PrefetchLab = () => {
  const queryClient = useQueryClient()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const query = useQuery({
    queryKey: ['tasks', 'list'],
    queryFn: ({ signal }) => fetchTaskList(signal),
  })
  const detailQuery = useQuery({
    queryKey: ['tasks', 'detail', selectedId],
    enabled: selectedId !== null,
    queryFn: ({ signal }) => fetchTaskDetail(selectedId!, signal),
  })
  const handlePrefetch = (id: string) => {
    queryClient
      .query({
        queryKey: ['tasks', 'detail', id],
        queryFn: ({ signal }) => fetchTaskDetail(id, signal),
        staleTime: 30_000,
      })
      .catch(() => {})
  }
  return (
    <div className="flex justify-between">
      <section>
        <p>任务二</p>
        {query.data?.map((v) => (
          <div
            className="flex gap-2"
            key={v.id}
            onMouseEnter={() => handlePrefetch(v.id)}
          >
            {v.title}
            <button onClick={() => setSelectedId(v.id)}>查看详情</button>
          </div>
        ))}
        <div>
          <p>{detailQuery.data?.title}</p>
          <p>{detailQuery.data?.description}</p>
        </div>
      </section>
      <RequestLog />
    </div>
  )
}

export default PrefetchLab
