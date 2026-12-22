// TODO(day053): 实现实时列表 + Query 缓存同步。

import { useState } from 'react'
import { useRealtimeTasks } from './useRealtimeTasks'

// 需求见 daily/day-053.md「任务 1–4」。
const RealtimeLab = () => {
  const [strategy, setStrategy] = useState<'patch' | 'invalidate'>('patch')
  const { linkStatus, taskListQuery } = useRealtimeTasks(strategy)
  return (
    <section>
      <h2>任务 053 · 实时数据与缓存同步</h2>
      <p>linkStatus: {linkStatus}</p>
      <p>isPending: {taskListQuery.isPending.toString()}</p>
      <p>isError: {taskListQuery.isError.toString()}</p>
      <p>isFetching: {taskListQuery.isFetching.toString()}</p>
      <div>
        <select
          value={strategy}
          onChange={(e) =>
            setStrategy(e.target.value as 'patch' | 'invalidate')
          }
        >
          <option value="patch">patch</option>
          <option value="invalidate">invalidate</option>
        </select>
      </div>
      <div>
        {taskListQuery.data?.map((v) => (
          <div key={v.id}>
            {v.title}-{new Date(v.updatedAt).toTimeString()}-
            {v.completed.toString()}
          </div>
        ))}
      </div>
    </section>
  )
}

export default RealtimeLab
