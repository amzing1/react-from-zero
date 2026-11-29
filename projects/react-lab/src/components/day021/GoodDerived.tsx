import { useState } from 'react'
import { mockTasks } from '../day018/data/seedTasks'

const GoodDerived = () => {
  console.log('render good')
  const [tasks] = useState(() => mockTasks)
  const [filter, setFilter] = useState({
    status: 'all',
  })
  const visible =
    filter.status === 'all'
      ? tasks
      : tasks.filter((v) => v.status === filter.status)

  return (
    <div>
      <p>current filter status: {filter.status}</p>
      <button onClick={() => setFilter({ status: 'todo' })}>show todo</button>
      <button onClick={() => setFilter({ status: 'done' })}>show done</button>

      {visible.map((v) => (
        <div key={v.id}>
          {v.title}-{v.status}
        </div>
      ))}
    </div>
  )
}

export default GoodDerived
