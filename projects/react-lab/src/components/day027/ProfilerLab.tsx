import { Profiler } from 'react'
import CallbackLab from './CallbackLab'
import ContextMemoLab from './ContextMemoLab'

const onRender = (
  id: string,
  phase: 'mount' | 'update' | 'nested-update',
  actualDuration: number,
  baseDuration: number,
) => {
  console.log(`[Profiler] ${id} · ${phase}`, {
    actualDuration: actualDuration.toFixed(2),
    baseDuration: baseDuration.toFixed(2),
  })
}

const ProfilerLab = () => {
  return (
    <div>
      <p>
        打开控制台，点击下面两个区域的按钮，观察 Profiler 日志；再用 React
        DevTools → Profiler 录制一次交互。
      </p>

      <Profiler id="callback-lab" onRender={onRender}>
        <CallbackLab />
      </Profiler>

      <Profiler id="context-lab" onRender={onRender}>
        <ContextMemoLab />
      </Profiler>
    </div>
  )
}

export default ProfilerLab
