import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createTask,
  deleteTask,
  fetchTaskList,
  setFailNextMutation,
  toggleTask,
  type Task,
} from './api'
import { useState } from 'react'

const MutationLab = () => {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState('')
  const query = useQuery({
    queryKey: ['tasks', 'list'],
    queryFn: ({ signal }) => fetchTaskList(signal),
  })
  const mutation = useMutation({
    mutationFn: createTask,
    onMutate: async (title) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] })
      const previous = queryClient.getQueryData<Task[]>(['tasks', 'list'])
      queryClient.setQueryData<Task[]>(['tasks', 'list'], (old) => [
        {
          id: crypto.randomUUID(),
          title,
          completed: false,
          updatedAt: Date.now(),
        },
        ...(old ?? []),
      ])
      return {
        previous,
      }
    },
    onError: (_e, _task, context) => {
      if (context?.previous)
        queryClient.setQueryData(['tasks', 'list'], context?.previous)
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ['tasks'],
      })
    },
    onSuccess: () => {
      setTitle('')
    },
  })

  const toggleMutation = useMutation({
    mutationFn: toggleTask,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] })
      const previous = queryClient.getQueryData<Task[]>(['tasks', 'list'])
      queryClient.setQueryData<Task[]>(['tasks', 'list'], (old) =>
        old?.map((v) => (v.id === id ? { ...v, completed: !v.completed } : v)),
      )
      return {
        previous,
      }
    },
    onError: (_e, _task, context) => {
      if (context?.previous)
        queryClient.setQueryData(['tasks', 'list'], context?.previous)
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ['tasks'],
      })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] })
      const previous = queryClient.getQueryData<Task[]>(['tasks', 'list'])
      queryClient.setQueryData<Task[]>(['tasks', 'list'], (old) =>
        old?.filter((v) => v.id !== id),
      )
      return {
        previous,
      }
    },
    onError: (_e, _task, context) => {
      if (context?.previous)
        queryClient.setQueryData(['tasks', 'list'], context?.previous)
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ['tasks'],
      })
    },
  })

  const handleAddTask = () => {
    if (title.trim() === '') {
      return
    }
    mutation.mutate(title.trim())
  }
  return (
    <div>
      <div className="flex gap-3">
        <div>isPending: {mutation.isPending.toString()}</div>
        <div>isError: {mutation.isError.toString()}</div>
        <div>error: {mutation.error?.message}</div>
        <button onClick={() => setFailNextMutation()}>
          fail next mutation
        </button>
      </div>
      {query.data?.map((v) => (
        <div key={v.id} className="flex gap-2">
          {v.title}
          <span>{v.completed ? '完成' : '未完成'}</span>
          <span>
            {toggleMutation.isPending.toString()}-
            {toggleMutation.error?.message}
          </span>
          <span>
            {deleteMutation.isPending.toString()}-
            {deleteMutation.error?.message}
          </span>
          <button onClick={() => toggleMutation.mutate(v.id)}>toggle</button>
          <button onClick={() => deleteMutation.mutate(v.id)}>delete</button>
        </div>
      ))}
      <div>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <button
          onClick={handleAddTask}
          disabled={mutation.isPending || title.trim() === ''}
        >
          add Task
        </button>
      </div>
    </div>
  )
}

export default MutationLab
