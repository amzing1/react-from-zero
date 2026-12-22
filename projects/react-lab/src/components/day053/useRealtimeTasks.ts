import { useQuery, useQueryClient } from '@tanstack/react-query'
import { createMockEventSource, fetchTasks, type Task } from './mockRealtime'
import { useEffect, useEffectEvent, useRef, useState } from 'react'

type LinkStatus = 'connecting' | 'open' | 'reconnecting'

const taskKeys = {
  all: ['tasks'] as const,
  list: ['tasks', 'list'] as const,
}

export function useRealtimeTasks(strategy: 'patch' | 'invalidate') {
  const hasConnectedBefore = useRef(false)
  const queryClient = useQueryClient()
  const [linkStatus, setLinkStatus] = useState<LinkStatus>('connecting')
  const taskListQuery = useQuery({
    queryKey: taskKeys.list,
    queryFn: ({ signal }) => fetchTasks(signal),
    refetchInterval: linkStatus === 'open' ? false: 5_000
  })

  const onCreated = useEffectEvent((e: Event) => {
    const msg = e as MessageEvent<string>
    const data = JSON.parse(msg.data) as Task
    if (strategy === 'invalidate') {
      queryClient.invalidateQueries({ queryKey: taskKeys.all })
    } else {
      queryClient.setQueryData<Task[]>(taskKeys.list, (prev) => {
        if (!prev) return prev
        if (prev.some((v) => v.id === data.id)) {
          return prev.map((p) => (p.id === data.id ? data : p))
        } else {
          return [data, ...prev]
        }
      })
    }
  })
  const onUpdated = useEffectEvent((e: Event) => {
    const msg = e as MessageEvent<string>
    const data = JSON.parse(msg.data) as Task
    if (strategy === 'invalidate') {
      queryClient.invalidateQueries({ queryKey: taskKeys.all })
    } else {
      queryClient.setQueryData<Task[]>(taskKeys.list, (prev) => {
        if (!prev) return prev
        const finded = prev.find((v) => v.id === data.id)
        if (finded && finded.updatedAt < data.updatedAt) {
          return prev.map((p) => (p.id === data.id ? data : p))
        }
      })
    }
  })
  const onDeleted = useEffectEvent((e: Event) => {
    const msg = e as MessageEvent<string>
    const data = JSON.parse(msg.data) as { id: string }
    if (strategy === 'invalidate') {
      queryClient.invalidateQueries({ queryKey: taskKeys.all })
    } else {
      queryClient.setQueryData<Task[]>(taskKeys.list, (prev) =>
        prev?.filter((v) => v.id !== data.id),
      )
    }
  })
  useEffect(() => {
    const source = createMockEventSource()
    source.onopen = () => {
      if (hasConnectedBefore.current) {
        queryClient.invalidateQueries({queryKey: taskKeys.all})
      } else {
        hasConnectedBefore.current = true
      }
      setLinkStatus('open')
    }
    source.onerror = () => {
      setLinkStatus('reconnecting')
    }
    source.addEventListener('task.created', onCreated)
    source.addEventListener('task.updated', onUpdated)
    source.addEventListener('task.deleted', onDeleted)

    return () => {
      // source.removeEventListener('task.created', onCreated)
      // source.removeEventListener('task.updated', onUpdated)
      // source.removeEventListener('task.deleted', onDeleted)
      source.close()
    }
  }, [queryClient])

  return {
    linkStatus,
    taskListQuery,
  }
}
