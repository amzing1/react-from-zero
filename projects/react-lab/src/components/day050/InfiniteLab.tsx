import { useInfiniteQuery } from '@tanstack/react-query'
import { fetchTaskPage } from './api'

const InfiniteLab = () => {
  const query = useInfiniteQuery({
    queryKey: ['tasks', 'infinite'],
    queryFn: ({ pageParam, signal }) => fetchTaskPage(pageParam, 5, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  })
  const list = query?.data?.pages.flatMap((page) => page.items)

  return (
    <div>
      <div>
        {list?.map((v) => (
          <div key={v.id}>{v.title}</div>
        ))}
      </div>
      <button
        disabled={!query.hasNextPage || query.isFetchingNextPage}
        onClick={() => query.fetchNextPage()}
      >
        {query.isFetchingNextPage ? '加载中...' : '加载更多'}
      </button>
      <div>
        <p>已加载页数：{query.data?.pages?.length || 0}</p>
        <p>条目总数：{list?.length || 0}</p>
      </div>
    </div>
  )
}

export default InfiniteLab
