import { useState } from 'react'
import {
  isServerOnline,
  setServerOnline,
  simulateCreateTask,
  simulateDeleteTask,
  simulateDuplicateLastEvent,
  simulateStaleUpdate,
  simulateToggleTask,
} from './mockRealtime'

// 模拟「另一个用户 / 服务端」产生变化；离线时事件仍写入服务端日志，
// 客户端重连后用 Last-Event-ID 续传。
const ServerControlBar = () => {
  const [online, setOnline] = useState(isServerOnline())

  const toggleOnline = () => {
    const next = !online
    setOnline(next)
    setServerOnline(next)
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span>服务端模拟：</span>
      <button onClick={() => simulateCreateTask()}>新增</button>
      <button onClick={() => simulateToggleTask()}>切换第一条</button>
      <button onClick={() => simulateDeleteTask()}>删除最后一条</button>
      <button onClick={() => simulateDuplicateLastEvent()}>重复上一条事件</button>
      <button onClick={() => simulateStaleUpdate()}>旧版本更新</button>
      <button onClick={toggleOnline}>{online ? '断开网络（离线）' : '恢复网络（在线）'}</button>
    </div>
  )
}

export default ServerControlBar
