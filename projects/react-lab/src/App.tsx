import MouseDemo from './components/day025/MouseTracker'
import TabsDemo from './components/day025/TabsDemo'
import Day026Demo from './components/day026/Day026Demo'

function App() {
  return (
    <div>
      <h2>Day 025 · Tabs（compound + 受控/非受控）</h2>
      <TabsDemo />
      <hr />
      <h2>Day 025 · render props / Hook / HOC</h2>
      <MouseDemo />
      <hr />
      <h2>Day 026 · 组件 API 与类型</h2>
      <Day026Demo />
    </div>
  )
}

export default App
