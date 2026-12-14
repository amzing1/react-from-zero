import { useState } from 'react'
import { setMockMode, type MockMode } from './mockServer'

const MODES: MockMode[] = [
  'normal',
  'http500',
  'business',
  'network',
  'plain',
  'invalidDto',
  'slow',
]

const MockModeBar = () => {
  const [mode, setMode] = useState<MockMode>('normal')

  const handleChange = (nextMode: MockMode) => {
    setMode(nextMode)
    setMockMode(nextMode)
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="mock-mode">mock 模式</label>
      <select
        id="mock-mode"
        value={mode}
        onChange={(event) => handleChange(event.target.value as MockMode)}
      >
        {MODES.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  )
}

export default MockModeBar
