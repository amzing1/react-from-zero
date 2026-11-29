import { useState } from 'react'

const EventErrorDemo = () => {
  const [errorMessage, setErrorMessage] = useState('')
  const handleClick = () => {
    try {
      throw new Error(
        '这个错误 Error Boundary 接不到，因为不在 render / 生命周期里',
      )
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : String(error))
    }
  }
  const handleClick2 = () => {
    throw new Error('error!')
  }
  return (
    <div>
      <button onClick={handleClick}>click</button>
      <button onClick={handleClick2}>click2</button>
      {errorMessage && <p>{errorMessage}</p>}
    </div>
  )
}

export default EventErrorDemo
