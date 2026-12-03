import { useState } from 'react'
import { SearchBar } from './components/SearchBar'
import { SearchResults } from './components/SearchResults'
import { useUserSearch } from './hooks/useUserSearch'

function App() {
  const [query, setQuery] = useState('')
  const { state, debouncedQuery, retry, simulateError, setSimulateError } =
    useUserSearch(query)

  return (
    <main className="app">
      <header className="hero">
        <p className="hero__eyebrow">Project C · Search Lab</p>
        <h1>用户目录搜索</h1>
        <p className="hero__lede">
          防抖 300ms、取消旧请求、加载 / 错误 / 空状态、失败重试。
        </p>
      </header>

      <SearchBar
        value={query}
        onChange={setQuery}
        onClear={() => setQuery('')}
      />

      <div className="toolbar">
        <label className="toolbar__toggle">
          <input
            type="checkbox"
            checked={simulateError}
            onChange={(event) => setSimulateError(event.target.checked)}
          />
          模拟服务错误
        </label>
        <span className="toolbar__hint">
          防抖后的请求词：{debouncedQuery || '—'}
        </span>
      </div>

      <SearchResults state={state} onRetry={retry} />

      <section className="notes" aria-label="观察提示">
        <h2>怎么观察</h2>
        <ol>
          <li>
            快速输入 <code>london</code>：短 query 的请求更慢；取消后旧结果不会覆盖新结果。
          </li>
          <li>打开 Network 面板，快速改词：旧请求应显示 canceled。</li>
          <li>勾选「模拟服务错误」→ 错误态；取消勾选或点「重试」恢复。</li>
          <li>
            输入 <code>zzz</code> 查看空状态。
          </li>
        </ol>
      </section>
    </main>
  )
}

export default App
