import { useQueries, useQuery } from '@tanstack/react-query'
import { fetchTaskDetail, fetchTaskList, fetchTaskStats } from './api'
import { useState } from 'react'
import RequestLog from './RequestLog'

const DependentLab = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const queries = useQueries({
    queries: [
      {
        queryKey: ['tasks', 'list'],
        queryFn: ({ signal }) => fetchTaskList(signal),
      },
      {
        queryKey: ['tasks', 'stats'],
        queryFn: ({ signal }) => fetchTaskStats(signal),
      },
    ],
  })
  const detailQuery = useQuery({
    queryKey: ['tasks', 'detail', selectedId],
    enabled: selectedId !== null,
    queryFn: ({ signal }) => fetchTaskDetail(selectedId!, signal),
  })
  return (
    <div className="flex justify-between">
      <section>
        {queries[0].data?.map((v) => (
          <div key={v.id} className="flex items-center gap-2">
            {v.title}
            <button onClick={() => setSelectedId(v.id)}>查看详情</button>
          </div>
        ))}
        <div>
          <div className="flex items-center gap-2">
            <div>status: {detailQuery.status}</div>
            <div>fetchStatus: {detailQuery.fetchStatus}</div>
            <div>isPending: {detailQuery.isPending.toString()}</div>
            <div>isLoading: {detailQuery.isLoading.toString()}</div>
            <div>isFetching: {detailQuery.isFetching.toString()}</div>
          </div>
          <section>
            <h2>status:</h2>
            <div>active count: {queries[1].data?.active}</div>
            <div>completed count: {queries[1].data?.completed}</div>
            <div>total count: {queries[1].data?.total}</div>
          </section>
          <div>
            <h2>详情:</h2>
            <p>{detailQuery.data?.title}</p>
            <p>{detailQuery.data?.description}</p>
          </div>
        </div>
      </section>
      <RequestLog />
    </div>
  )
}

export default DependentLab
