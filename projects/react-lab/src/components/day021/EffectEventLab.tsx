import { useEffect, useEffectEvent, useRef, useState } from 'react'

type Theme = 'light' | 'dark'

interface RoomProps {
  roomId: string
  theme: Theme
  muted: boolean
}

interface MockConnection {
  on: (event: 'connected', handler: () => void) => void
  connect: () => void
  disconnect: () => void
}

// 模拟第三方连接：800ms 后触发 connected
const createConnection = (label: string): MockConnection => {
  let timer: number | undefined
  let onConnected: (() => void) | undefined
  console.log(`[connection:${label}] create`)

  return {
    on(event, handler) {
      if (event === 'connected') onConnected = handler
    },
    connect() {
      console.log(`[connection:${label}] connect`)
      timer = window.setTimeout(() => {
        console.log(`[connection:${label}] connected`)
        onConnected?.()
      }, 800)
    },
    disconnect() {
      console.log(`[connection:${label}] disconnect`)
      if (timer !== undefined) window.clearTimeout(timer)
    },
  }
}

// ❌ 错误示范：theme / muted 进依赖 → 换主题就断线重连
const WrongRoom = ({ roomId, theme, muted }: RoomProps) => {
  useEffect(() => {
    const connection = createConnection(`wrong-${roomId}`)
    connection.on('connected', () => {
      console.log(
        `[WrongRoom] connected -> theme=${theme}, muted=${String(muted)}`,
      )
    })
    connection.connect()
    return () => connection.disconnect()
  }, [roomId, theme, muted])

  return (
    <div>
      <strong>WrongRoom</strong>：room={roomId}，theme={theme}，muted=
      {String(muted)}
    </div>
  )
}

// ✅ Effect Event：换 theme / muted 不重连，回调仍读最新值
const GoodRoom = ({ roomId, theme, muted }: RoomProps) => {
  const onConnected = useEffectEvent(() => {
    console.log(
      `[GoodRoom] connected -> theme=${theme}, muted=${String(muted)}`,
    )
  })

  useEffect(() => {
    const connection = createConnection(`good-${roomId}`)
    connection.on('connected', onConnected)
    connection.connect()
    return () => connection.disconnect()
  }, [roomId])

  return (
    <div>
      <strong>GoodRoom</strong>：room={roomId}，theme={theme}，muted=
      {String(muted)}
    </div>
  )
}

// ✅ Effect Event + interval：读最新 count/theme，不重建定时器
const EffectEventTimer = ({ theme }: { theme: Theme }) => {
  const [count, setCount] = useState(0)

  const onTick = useEffectEvent(() => {
    console.log(`[EffectEventTimer] tick -> count=${count}, theme=${theme}`)
  })

  useEffect(() => {
    console.log('[EffectEventTimer] setup interval')
    const id = window.setInterval(() => {
      onTick()
      setCount((prev) => prev + 1)
    }, 1000)
    return () => {
      console.log('[EffectEventTimer] cleanup interval')
      window.clearInterval(id)
    }
  }, [])

  return (
    <p>
      EffectEventTimer：count = {count}，theme = {theme}
    </p>
  )
}

// ⚠️ 对照：ref 保存最新值也能做到，但要额外维护一个同步 Effect
const RefTimer = ({ theme }: { theme: Theme }) => {
  const [count, setCount] = useState(0)
  const latestRef = useRef({ count, theme })

  useEffect(() => {
    latestRef.current = { count, theme }
  })

  useEffect(() => {
    console.log('[RefTimer] setup interval')
    const id = window.setInterval(() => {
      const latest = latestRef.current
      console.log(`[RefTimer] tick -> count=${latest.count}, theme=${latest.theme}`)
      setCount((prev) => prev + 1)
    }, 1000)
    return () => {
      console.log('[RefTimer] cleanup interval')
      window.clearInterval(id)
    }
  }, [])

  return (
    <p>
      RefTimer：count = {count}，theme = {theme}
    </p>
  )
}

const TimerLab = () => {
  const [theme, setTheme] = useState<Theme>('light')

  return (
    <section>
      <h3>定时器：读最新 theme，不重建</h3>
      <div>
        theme：
        <button onClick={() => setTheme('light')}>light</button>
        <button onClick={() => setTheme('dark')}>dark</button>
      </div>
      <EffectEventTimer theme={theme} />
      <RefTimer theme={theme} />
      <p>
        观察：切换 theme 时 setup / cleanup 日志不新增；下一次 tick
        日志里的 theme 已是最新值。
      </p>
    </section>
  )
}

const EffectEventLab = () => {
  const [roomId, setRoomId] = useState('general')
  const [theme, setTheme] = useState<Theme>('light')
  const [muted, setMuted] = useState(false)

  return (
    <section>
      <h3>useEffectEvent：读最新值，但不重新同步</h3>
      <div>
        room：
        <select
          value={roomId}
          onChange={(event) => setRoomId(event.target.value)}
        >
          <option value="general">general</option>
          <option value="random">random</option>
        </select>
        theme：
        <select
          value={theme}
          onChange={(event) => setTheme(event.target.value as Theme)}
        >
          <option value="light">light</option>
          <option value="dark">dark</option>
        </select>
        <label>
          <input
            type="checkbox"
            checked={muted}
            onChange={(event) => setMuted(event.target.checked)}
          />
          静音
        </label>
      </div>
      <WrongRoom roomId={roomId} theme={theme} muted={muted} />
      <GoodRoom roomId={roomId} theme={theme} muted={muted} />
      <TimerLab />
    </section>
  )
}

export default EffectEventLab
