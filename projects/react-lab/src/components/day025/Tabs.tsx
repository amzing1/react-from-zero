/* oxlint-disable react/only-export-components -- compound 组件模式：通过 Object.assign 挂载静态子组件，与 Fast Refresh 启发式规则冲突 */
import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'

interface TabsCtx {
  value: string
  setValue: (v: string) => void
  baseId: string
}

interface TabsProps {
  value?: string
  defaultValue?: string
  onValueChange?: (v: string) => void
  children: ReactNode
}

const TabsContext = createContext<TabsCtx | null>(null)
const getTabId = (baseId: string, value: string) => `${baseId}-tab-${value}`
const getPanelId = (baseId: string, value: string) => `${baseId}-panel-${value}`

const useTabsContext = (component: string) => {
  const context = useContext(TabsContext)
  if (!context) {
    throw new Error(`<${component}> 必须在 <Tabs> 内使用`)
  }
  return context
}

function useControllableState<T>(opts: {
  value?: T
  defaultValue: T
  onChange?: (next: T) => void
}) {
  const { value, defaultValue, onChange } = opts
  const [internal, setInternal] = useState(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? value : internal

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next) // 受控时绝不自更新
      onChange?.(next)
    },
    [isControlled, onChange],
  )

  return [current, setValue] as const
}

function TabsRoot({ value, defaultValue, onValueChange, children }: TabsProps) {
  const baseId = useId()
  const [current, setCurrent] = useControllableState({
    value,
    defaultValue: defaultValue ?? '',
    onChange: onValueChange,
  })
  const contextValue: TabsCtx = useMemo(
    () => ({
      value: current,
      setValue: setCurrent,
      baseId,
    }),
    [current, setCurrent, baseId],
  )
  return (
    <TabsContext.Provider value={contextValue}>{children}</TabsContext.Provider>
  )
}

function TabsList({ children }: { children: ReactNode }) {
  // 观察实验：Tabs 自身 state 变化时，List 不消费 Context，应跳过渲染
  console.log('render tabs list')
  return <div role="tablist">{children}</div>
}

function TabsTab({ value, children }: { value: string; children: ReactNode }) {
  const ctx = useTabsContext('Tabs.Tab')
  const id = getTabId(ctx.baseId, value)
  const selected = ctx.value === value

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    const list = e.currentTarget.closest('[role="tablist"]')
    if (!list) return
    const tabs = Array.from(
      list.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
    )
    const index = tabs.indexOf(e.currentTarget)
    if (index === -1) return

    let nextIndex: number
    switch (e.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % tabs.length
        break
      case 'ArrowLeft':
        nextIndex = (index - 1 + tabs.length) % tabs.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = tabs.length - 1
        break
      default:
        return
    }

    e.preventDefault()
    const next = tabs[nextIndex]
    next?.focus()
    const nextValue = next?.dataset.value
    if (nextValue !== undefined) ctx.setValue(nextValue)
  }

  return (
    <button
      type="button"
      role="tab"
      id={id}
      aria-selected={selected}
      aria-controls={getPanelId(ctx.baseId, value)}
      tabIndex={selected ? 0 : -1}
      data-value={value}
      onClick={() => ctx.setValue(value)}
      onKeyDown={handleKeyDown}
    >
      {children}
    </button>
  )
}

function TabsPanel({
  value,
  children,
}: {
  value: string
  children: ReactNode
}) {
  const ctx = useTabsContext('Tabs.Panel')
  const panelId = getPanelId(ctx.baseId, value)

  if (ctx.value !== value) {
    return null
  }

  return (
    <div
      role="tabpanel"
      id={panelId}
      aria-labelledby={getTabId(ctx.baseId, value)}
    >
      {children}
    </div>
  )
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Tab: TabsTab,
  Panel: TabsPanel,
})
