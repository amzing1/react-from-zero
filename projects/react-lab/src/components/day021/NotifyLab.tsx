import { useEffect, useState } from 'react'

interface ToggleProps {
  onChange: (next: boolean) => void
}

// ❌ Effect 通知父组件：挂载时也会触发；每次交互多一轮 render
const BadToggle = ({ onChange }: ToggleProps) => {
  const [isOn, setIsOn] = useState(false)

  console.log('[BadToggle] render', isOn)

  useEffect(() => {
    console.log('[BadToggle] notify effect ->', isOn)
    onChange(isOn)
  }, [isOn, onChange])

  return (
    <button onClick={() => setIsOn((prev) => !prev)}>
      {isOn ? 'ON' : 'OFF'}
    </button>
  )
}

const BadNotify = () => {
  const [parentOn, setParentOn] = useState(false)

  console.log('[BadNotify] render parentOn =', parentOn)

  return (
    <section>
      <h3>❌ Effect 通知父组件</h3>
      <p>父组件状态：{String(parentOn)}</p>
      <BadToggle onChange={setParentOn} />
    </section>
  )
}

// ✅ 同一事件里更新双方：React 18+ 自动批处理，只 render 一轮
const GoodToggle = ({ onChange }: ToggleProps) => {
  const [isOn, setIsOn] = useState(false)

  console.log('[GoodToggle] render', isOn)

  const toggle = () => {
    const next = !isOn
    setIsOn(next)
    onChange(next)
  }

  return <button onClick={toggle}>{isOn ? 'ON' : 'OFF'}</button>
}

const GoodNotify = () => {
  const [parentOn, setParentOn] = useState(false)

  console.log('[GoodNotify] render parentOn =', parentOn)

  return (
    <section>
      <h3>✅ 事件处理里同时更新双方</h3>
      <p>父组件状态：{String(parentOn)}</p>
      <GoodToggle onChange={setParentOn} />
    </section>
  )
}

// ✅ 完全受控：状态只在父组件，子组件只负责调用 onChange
interface ControlledToggleProps {
  value: boolean
  onChange: (next: boolean) => void
}

const ControlledToggle = ({ value, onChange }: ControlledToggleProps) => {
  return <button onClick={() => onChange(!value)}>{value ? 'ON' : 'OFF'}</button>
}

const ControlledNotify = () => {
  const [isOn, setIsOn] = useState(false)

  console.log('[ControlledNotify] render', isOn)

  return (
    <section>
      <h3>✅ 完全受控</h3>
      <p>父组件状态：{String(isOn)}</p>
      <ControlledToggle value={isOn} onChange={setIsOn} />
    </section>
  )
}

const NotifyLab = () => {
  return (
    <div>
      <BadNotify />
      <GoodNotify />
      <ControlledNotify />
    </div>
  )
}

export default NotifyLab
