import { useState } from 'react'

const BuggyCounter = () => {
  const [count, setCount] = useState(0)
  if (count === 3) {
    throw Error('count is error')
  }
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>+</button>
    </div>
  )
}

export default BuggyCounter
