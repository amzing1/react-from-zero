import {
  useEffect,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react'

interface MousePosition {
  x: number
  y: number
}

// 选 Hook 的场景：业务组件内部复用逻辑，首选 useMouse()。
// 选 render props 的场景：库/组件需要把「状态 + 渲染时机」一起交给调用方，
// 或需要同时提供组件 API 与 Hook API、兼容类组件。
function useMouse() {
  const [pos, setPos] = useState<MousePosition>({ x: 0, y: 0 })

  useEffect(() => {
    const handleMousemove = (e: MouseEvent) => {
      setPos({ x: e.pageX, y: e.pageY })
    }
    window.addEventListener('mousemove', handleMousemove)
    return () => {
      window.removeEventListener('mousemove', handleMousemove)
    }
  }, [])

  return pos
}

// render props 版：内部复用 useMouse，只负责把状态交给调用方渲染
function MouseTracker({
  children,
}: {
  children: (pos: MousePosition) => ReactNode
}) {
  const { x, y } = useMouse()
  return children({ x, y })
}

// HOC 的坑：嵌套地狱、注入 props 命名冲突、ref / 静态属性透传、
// 在 render 内调用导致组件类型每次变化 -> 子树反复卸载重挂载。
// 仍适用：权限守卫、错误边界包装、埋点等横切整棵组件树的场景。
function withRenderLog<P extends object>(Wrapped: ComponentType<P>) {
  const name = `withRenderLog(${Wrapped.displayName ?? Wrapped.name})`

  function WithRenderLog(props: P) {
    console.log(`[HOC] render ${name}`)
    return <Wrapped {...props} />
  }

  WithRenderLog.displayName = name
  return WithRenderLog
}

// 模块顶层创建：组件类型稳定，不会每次 render 卸载重挂载
const HocMouseTracker = withRenderLog(MouseTracker)

// Hook 版：只记录 render，不增加组件层级；Hooks 时代逻辑复用的首选
function useRenderLog(name: string) {
  console.log(`[Hook] render ${name}`)
}

function MouseDemo() {
  const { x, y } = useMouse()
  useRenderLog('MouseDemo')

  return (
    <div>
      <h3>render props</h3>
      <MouseTracker>
        {({ x, y }) => (
          <div>
            x: {x}; y: {y}
          </div>
        )}
      </MouseTracker>

      <h3>自定义 Hook</h3>
      <div>
        x: {x}; y: {y}
      </div>

      <h3>HOC 包裹 render props 组件</h3>
      <HocMouseTracker>
        {({ x, y }) => (
          <div>
            x: {x}; y: {y}
          </div>
        )}
      </HocMouseTracker>
    </div>
  )
}

export default MouseDemo
