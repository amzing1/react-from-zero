import { useRef, useState } from 'react'
import { create } from 'zustand'
import { useShallow } from 'zustand/shallow'
import ErrorBoundary from '../day023/ErrorBoundary'

type LabStore = {
  a: number
  b: number
  unrelated: number
  actionA: () => void
  actionB: () => void
  actionC: () => void
}

const useLabStore = create<LabStore>()((set) => ({
  a: 0,
  b: 0,
  unrelated: 0,
  actionA: () => set((prev) => ({ a: prev.a + 1 })),
  actionB: () => set((prev) => ({ b: prev.b + 1 })),
  actionC: () => set((prev) => ({ unrelated: prev.unrelated + 1 })),
}))

const useRenderCounter = (name: string) => {
  const c = useRef(-1)
  c.current++
  const text = `${name} - ${c.current}次`
  return {
    text,
  }
}

const Child1 = () => {
  const store = useLabStore()
  const { text } = useRenderCounter('child1')
  return (
    <div>
      child1-{store.a}-{store.b}-{text}
    </div>
  )
}
const Child2 = () => {
  const a = useLabStore((s) => s.a)
  const { text } = useRenderCounter('child2')
  return (
    <div>
      child2-{a}-{text}
    </div>
  )
}
const Child3 = () => {
  const v = useLabStore((s) => ({ a: s.a, b: s.b }))
  const { text } = useRenderCounter('child3')

  return (
    <div>
      child3-{v.a}-{v.b}-{text}
    </div>
  )
}
const Child4 = () => {
  const v = useLabStore(useShallow((s) => ({ a: s.a, b: s.b })))
  const { text } = useRenderCounter('child4')

  return (
    <div>
      child4-{v.a}-{v.b}-{text}
    </div>
  )
}
const Child5 = () => {
  const a = useLabStore((s) => s.b)
  const { text } = useRenderCounter('child5')
  return (
    <div>
      child5-{a}-{text}
    </div>
  )
}

const RenderCountLab = () => {
  const actionA = useLabStore((s) => s.actionA)
  const actionB = useLabStore((s) => s.actionB)
  const actionC = useLabStore((s) => s.actionC)
  const [show, setShow] = useState(false)
  return (
    <div>
      <Child1 />
      <Child2 />
      {show && (
        <ErrorBoundary
          fallback={(error, reset) => (
            <div style={{ color: '#b91c1c' }}>
              Child3 崩溃（预期）：{error.message}
              <button onClick={reset}>reset（会再次崩溃）</button>
              点 show child3 卸载即可恢复
            </div>
          )}
        >
          <Child3 />
        </ErrorBoundary>
      )}
      <Child4 />
      <Child5 />
      <button onClick={actionA}>actionA</button>
      <button onClick={actionB}>actionB</button>
      <button onClick={actionC}>actionC</button>
      <button onClick={() => setShow((prev) => !prev)}>show child3</button>
    </div>
  )
}

export default RenderCountLab
