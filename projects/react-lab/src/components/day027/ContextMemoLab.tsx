import {
  createContext,
  memo,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

type ThemeValue = 'light' | 'dark'
type ThemeContextValue = {
  theme: ThemeValue
  toggleTheme: () => void
}
const ThemeContext = createContext<ThemeContextValue | null>(null)
const useThemeContext = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('theme context is null')
  }
  return context
}

const Child1 = memo(() => {
  const context = useThemeContext()
  console.log('render child1')
  return <div>child1: {context.theme}</div>
})

const Child2 = memo(() => {
  console.log('render child2')
  return <div>child2</div>
})

const ContextMemoLab = () => {
  const [theme, setTheme] = useState<ThemeValue>('light')
  const [count, setCount] = useState(0)

  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
    [setTheme],
  )

  const themeContextValue: ThemeContextValue = useMemo(
    () => ({
      theme,
      toggleTheme,
    }),
    [theme, toggleTheme],
  )

  return (
    <ThemeContext.Provider value={themeContextValue}>
      <Child1 />
      <Child2 />
      count: {count}
      <button onClick={toggleTheme}>toggle theme</button>
      <button onClick={() => setCount((prev) => prev + 1)}>add count</button>
    </ThemeContext.Provider>
  )
}

export default ContextMemoLab
