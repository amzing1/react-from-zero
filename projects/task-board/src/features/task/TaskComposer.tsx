import { useState } from 'react'
import type { Task } from './types'
import TaskForm, { type TaskFormValues } from './TaskForm'
import { useTaskStore } from './taskStore'

const TaskComposer = () => {
  const addTask = useTaskStore((s) => s.addTask)
  const [showForm, setShowForm] = useState(false)
  console.log('render task composer')

  const handleCreate = (values: TaskFormValues) => {
    const task: Task = {
      ...values,
      id: crypto.randomUUID(),
      status: 'todo',
      createdAt: new Date().toISOString(),
    }
    addTask(task)
    setShowForm(false)
  }

  return (
    <div className="task-composer">
      {!showForm && <button onClick={() => setShowForm(true)}>新建任务</button>}
      {showForm && (
        <TaskForm
          type="add"
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  )
}

export default TaskComposer
