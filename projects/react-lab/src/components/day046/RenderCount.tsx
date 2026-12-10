import { useEffect, useRef } from 'react'

// 用 Effect 更新 DOM 文本来计数：不触发 setState，避免把实验本身变成重渲染源。
// StrictMode 挂载时 Effect 会 setup → cleanup → setup，所以初始读数从 2 开始。
const RenderCount = () => {
  const renders = useRef(0)
  const node = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    renders.current += 1
    if (node.current) {
      node.current.textContent = String(renders.current)
    }
  })

  return (
    <span ref={node} style={{ marginLeft: 6, fontSize: 12, color: '#888' }}>
      …
    </span>
  )
}

export default RenderCount
