import { type ReactNode } from 'react'
import { mockTasks } from './data/seedTasks'
import { TaskContext, TaskDispatchContext, taskReducer } from './TaskContext'
import { parseTasks, STORAGE_KEY } from './taskStorage'
import { usePersistentReducer } from '@/hooks/usePersistentReducer'

interface Props {
  children: ReactNode
}

const TaskProvider = ({ children }: Props) => {
  const [tasks, dispatch] = usePersistentReducer(taskReducer, STORAGE_KEY, mockTasks, parseTasks)

  return (
    <TaskContext.Provider value={tasks}>
      <TaskDispatchContext.Provider value={dispatch}>
        {children}
      </TaskDispatchContext.Provider>
    </TaskContext.Provider>
  )
}

export default TaskProvider
