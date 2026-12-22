import { useLoaderData } from 'react-router'
import { fetchStats } from './api'

export default function StatsRoute() {
  const stats = useLoaderData<typeof fetchStats>()
  return (
    <section>
      <h2>任务统计</h2>
      <dl>
        <dt>任务总数</dt>
        <dd>{stats.total}</dd>
        <dt>进行中</dt>
        <dd>{stats.active}</dd>
        <dt>已完成</dt>
        <dd>{stats.done}</dd>
      </dl>
    </section>
  )
}
