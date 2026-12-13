import { useState } from 'react'
import TaskForm, { type TaskFormValues } from './TaskForm'
import type { Task } from './types'
import { useTaskStore } from './taskStore'

interface Props {
  task: Task
}

const TaskAction = ({ task }: Props) => {
  const updateTask = useTaskStore((s) => s.updateTask)
  const advanceTask = useTaskStore((s) => s.advanceTask)
  const removeTask = useTaskStore((s) => s.removeTask)
  const [editing, setEditing] = useState(false)

  const handleUpdate = (values: TaskFormValues) => {
    updateTask(task.id, values)
    setEditing(false)
  }

  return (
    <div className="task-item__actions">
      <button
        disabled={task.status === 'done'}
        onClick={() => advanceTask(task.id)}
      >
        前进
      </button>
      <button onClick={() => removeTask(task.id)}>删除</button>
      {!editing && <button onClick={() => setEditing(true)}>编辑</button>}
      {editing && (
        <TaskForm
          type="edit"
          task={task}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
        />
      )}
    </div>
  )
}

export default TaskAction
