import { useCallback, useSyncExternalStore } from 'react'

type Listener = () => void

export interface AtomState {
  value: unknown
  initialized: boolean
  listeners: Set<Listener>
  dependencies: Set<Atom<unknown>>
  dependents: Set<Atom<unknown>>
}

export interface Atom<T> {
  read: (get: Getter) => T
  state: AtomState
}

export interface WritableAtom<T, Arg> extends Atom<T> {
  write: (get: Getter, set: Setter, arg: Arg) => void
}

export type Getter = <T>(atom: Atom<T>) => T
export type Setter = <T, Arg>(atom: WritableAtom<T, Arg>, arg: Arg) => void

const createState = (): AtomState => ({
  value: undefined,
  initialized: false,
  listeners: new Set(),
  dependencies: new Set(),
  dependents: new Set(),
})

function getAtomValue(atom: Atom<unknown>): unknown {
  const state = atom.state
  if (state.initialized) return state.value

  // 重新求值前断开旧依赖，避免依赖切换后残留通知边
  for (const dependency of state.dependencies) {
    dependency.state.dependents.delete(atom)
  }
  state.dependencies.clear()

  const get: Getter = <T>(dependency: Atom<T>): T => {
    state.dependencies.add(dependency)
    dependency.state.dependents.add(atom)
    return getAtomValue(dependency) as T
  }

  state.value = atom.read(get)
  state.initialized = true
  return state.value
}

function invalidateDependents(
  atom: Atom<unknown>,
  seen = new Set<Atom<unknown>>(),
): void {
  for (const dependent of atom.state.dependents) {
    if (seen.has(dependent)) continue
    seen.add(dependent)
    dependent.state.initialized = false
    invalidateDependents(dependent, seen)
  }
}

function notifySubscribers(
  atom: Atom<unknown>,
  seen = new Set<Atom<unknown>>(),
): void {
  if (seen.has(atom)) return
  seen.add(atom)
  for (const listener of atom.state.listeners) listener()
  for (const dependent of atom.state.dependents) {
    notifySubscribers(dependent, seen)
  }
}

function setAtomValue(atom: Atom<unknown>, update: unknown): void {
  const previous = getAtomValue(atom)
  const next =
    typeof update === 'function'
      ? (update as (prev: unknown) => unknown)(previous)
      : update
  if (Object.is(next, previous)) return

  atom.state.value = next
  atom.state.initialized = true
  invalidateDependents(atom)
  notifySubscribers(atom)
}

function subscribeAtom(atom: Atom<unknown>, listener: Listener): () => void {
  atom.state.listeners.add(listener)
  return () => {
    atom.state.listeners.delete(listener)
  }
}

// 注意：与真实 Jotai 一样，函数作为第一个参数会被当作 read 函数，
// 因此这个 mini 版本不支持「函数值」作为初始 state。
export function atom<T>(readFn: (get: Getter) => T): Atom<T>
export function atom<T>(initialValue: T): WritableAtom<T, T | ((prev: T) => T)>
export function atom<Arg>(
  initialValue: null,
  writeFn: (get: Getter, set: Setter, arg: Arg) => void,
): WritableAtom<null, Arg>
export function atom(
  initialValueOrRead: unknown,
  writeFn?: (...args: any[]) => void,
): Atom<unknown> {
  const state = createState()

  if (typeof initialValueOrRead === 'function' && writeFn === undefined) {
    return {
      read: initialValueOrRead as (get: Getter) => unknown,
      state,
    }
  }

  state.value = initialValueOrRead
  state.initialized = true

  if (writeFn) {
    return {
      read: () => state.value,
      state,
      write: writeFn,
    } as WritableAtom<unknown, unknown>
  }

  const writable: WritableAtom<unknown, unknown> = {
    read: () => state.value,
    state,
    write: () => {},
  }
  writable.write = (_get, _set, arg) => {
    setAtomValue(writable, arg)
  }
  return writable
}

export function useAtomValue<T>(atom: Atom<T>): T {
  const subscribe = useCallback(
    (listener: Listener) => subscribeAtom(atom, listener),
    [atom],
  )
  const getSnapshot = useCallback(() => getAtomValue(atom) as T, [atom])
  return useSyncExternalStore(subscribe, getSnapshot)
}

export function useSetAtom<T, Arg>(
  atom: WritableAtom<T, Arg>,
): (arg: Arg) => void {
  return useCallback(
    (arg: Arg) => {
      const get: Getter = <U>(target: Atom<U>): U => getAtomValue(target) as U
      const set: Setter = <U, A>(target: WritableAtom<U, A>, value: A) => {
        setAtomValue(target, value)
      }
      atom.write(get, set, arg)
    },
    [atom],
  )
}

export function useAtom<T, Arg>(
  atom: WritableAtom<T, Arg>,
): [T, (arg: Arg) => void] {
  const value = useAtomValue(atom)
  const setValue = useSetAtom(atom)
  return [value, setValue]
}
