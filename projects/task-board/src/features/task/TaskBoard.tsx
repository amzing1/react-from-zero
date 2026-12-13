import { lazy, Suspense, useState } from 'react'
import TaskList from './TaskList'
import TaskToolbar from './TaskToolbar'
import { countByStatus, selectVisibleTasks } from './taskSelectors'
import type { TaskFilter } from './types'
import ErrorBoundary from '@/components/ErrorBoundary'
import { useTaskStore } from './taskStore'

const StatusSummary = lazy(async () => {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 500)
  })
  return import('./StatusSummary')
})

const EMPTY_FILTER: TaskFilter = {
  keyword: '',
  status: 'all',
  priority: 'all',
}

const TaskBoard = () => {
  const tasks = useTaskStore((s) => s.tasks)
  const [filter, setFilter] = useState<TaskFilter>(EMPTY_FILTER)

  const visibleTasks = selectVisibleTasks(tasks, filter)
  const counts = countByStatus(tasks)

  return (
    <section className="task-board">
      <TaskToolbar filter={filter} onChangeFilter={setFilter} />
      <ErrorBoundary
        fallback={(error, reset) => (
          <div>
            <p>{error.message}</p>
            <button onClick={reset}>retry</button>
          </div>
        )}
      >
        <Suspense fallback={<div>loading</div>}>
          <StatusSummary
            counts={counts}
            total={tasks.length}
            visible={visibleTasks.length}
          />
        </Suspense>
      </ErrorBoundary>

      {tasks.length === 0 ? (
        <p className="task-empty">还没有任务，点击「新建任务」开始。</p>
      ) : visibleTasks.length === 0 ? (
        <p className="task-empty">
          没有匹配的任务。
          <button onClick={() => setFilter({ ...EMPTY_FILTER })}>
            清除筛选
          </button>
        </p>
      ) : (
        <TaskList list={visibleTasks} />
      )}
    </section>
  )
}

export default TaskBoard
