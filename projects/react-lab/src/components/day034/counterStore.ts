import { useSyncExternalStore } from 'react'

let count = { value: 0 }
const listeners = new Set<() => void>()

const getSnapshot = () => count
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    console.log('cleanup', listeners.size)
  }
}

const increment = () => {
  count = { value: count.value + 1 }
  listeners.forEach((v) => v())
}

export function useCounterStore() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot)

  return {
    count: snapshot,
    increment,
  }
}
