import { useState, useEffect } from 'react'
import { mockTasks } from '../day018/data/seedTasks'

const BadDerived = () => {
  console.log('render bad')
  const [tasks] = useState(() => mockTasks)
  const [filter, setFilter] = useState({
    status: 'all',
  })
  const [visible, setVisible] = useState<typeof mockTasks>([])

  useEffect(() => {
    console.log('sync')
    setVisible(
      filter.status === 'all'
        ? tasks
        : tasks.filter((v) => v.status === filter.status),
    )
  }, [filter, tasks])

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

export default BadDerived
