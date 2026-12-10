import RenderCount from './RenderCount'
import { atom, useAtom, useAtomValue, useSetAtom } from './miniJotai'

const countAtom = atom(0)
const doubleAtom = atom((get) => get(countAtom) * 2)
const incrementAtom = atom<void>(null, (get, set) => {
  set(countAtom, get(countAtom) + 1)
})
const nameAtom = atom('Jotai')

const CountValue = () => {
  const count = useAtomValue(countAtom)
  return (
    <p style={{ margin: '4px 0' }}>
      useAtomValue(countAtom)：<strong>{count}</strong> <RenderCount />
    </p>
  )
}

const DoubleValue = () => {
  const double = useAtomValue(doubleAtom)
  return (
    <p style={{ margin: '4px 0' }}>
      派生 doubleAtom：<strong>{double}</strong> <RenderCount />
    </p>
  )
}

const CounterControls = () => {
  const [count, setCount] = useAtom(countAtom)
  return (
    <div style={{ margin: '4px 0' }}>
      <button onClick={() => setCount((value) => value - 1)}>-</button>
      <strong style={{ margin: '0 8px' }}>{count}</strong>
      <button onClick={() => setCount((value) => value + 1)}>+</button>
      <RenderCount />
    </div>
  )
}

const IncrementButton = () => {
  const increment = useSetAtom(incrementAtom)
  return (
    <button onClick={() => increment()} style={{ margin: '4px 8px 4px 0' }}>
      写 atom +1（useSetAtom，不订阅值）
      <RenderCount />
    </button>
  )
}

const NameEditor = () => {
  const [name, setName] = useAtom(nameAtom)
  return (
    <label style={{ display: 'block', marginTop: 8 }}>
      名字（独立 atom）：
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        style={{ marginLeft: 6, padding: 4 }}
      />
      <RenderCount />
    </label>
  )
}

const JotaiLab = () => (
  <section style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
    <h3 style={{ marginTop: 0 }}>JotaiLab · atom 级订阅（mini 实现）</h3>
    <p style={{ color: '#555', fontSize: 13 }}>
      点 +：CountValue / DoubleValue / CounterControls 的计数增加；
      IncrementButton 只拿 setter，不订阅值，计数不变。输入名字只触发
      NameEditor。括号里的数字是 Effect 执行次数：StrictMode 挂载从 2 开始，更新
      每次 +1。
    </p>
    <CountValue />
    <DoubleValue />
    <CounterControls />
    <IncrementButton />
    <NameEditor />
  </section>
)

export default JotaiLab
