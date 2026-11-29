import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'

type Theme = 'light' | 'dark'

const THEME_KEY = 'day022:theme'
const NAME_KEY = 'day022:name'

const ThemePanel = ({ label }: { label: string }) => {
  const [theme, setTheme] = useLocalStorage<Theme>(THEME_KEY, 'light')

  console.log(`[ThemePanel ${label}] render`, theme)

  return (
    <div>
      <strong>{label}</strong>：theme = {theme}{' '}
      <button
        onClick={() =>
          setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
        }
      >
        toggle
      </button>
    </div>
  )
}

const StorageLab = () => {
  const [name, setName] = useLocalStorage<string>(NAME_KEY, '')
  const [raw, setRaw] = useState('')

  const readRaw = () => {
    setRaw(
      JSON.stringify(
        {
          [THEME_KEY]: window.localStorage.getItem(THEME_KEY),
          [NAME_KEY]: window.localStorage.getItem(NAME_KEY),
        },
        null,
        2,
      ),
    )
  }

  const writeInvalid = () => {
    window.localStorage.setItem(THEME_KEY, '{bad json')
    setRaw(
      '已把 theme 写成非法 JSON：刷新页面，观察是否崩溃（应回退 light 并自动修复）',
    )
  }

  const reset = () => {
    window.localStorage.removeItem(THEME_KEY)
    window.localStorage.removeItem(NAME_KEY)
    setRaw('已删除两个 key：刷新页面后所有面板恢复默认值')
  }

  const reload = () => {
    window.location.reload()
  }

  return (
    <section>
      <h3>useLocalStorage</h3>
      <label>
        昵称：
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <ThemePanel label="Panel A" />
      <ThemePanel label="Panel B（同一 key）" />
      <div>
        <button onClick={readRaw}>读取原始 localStorage</button>
        <button onClick={writeInvalid}>写入非法 JSON</button>
        <button onClick={reset}>清空 key</button>
        <button onClick={reload}>刷新页面</button>
      </div>
      <pre>{raw}</pre>
      <p>
        观察：A 切主题时 B 不跟随（同一标签页各自持有 state）；刷新后 A / B
        都从 storage 恢复。非法 JSON 会回退到初始值，不崩溃。
      </p>
    </section>
  )
}

export default StorageLab
