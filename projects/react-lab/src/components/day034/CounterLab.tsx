import { useState } from "react"
import { useCounterStore } from "./counterStore"

const Child1 = () => {
  const {count, increment} = useCounterStore()

  return <div>
    <p>child1 count: {count.value}</p>
    <button onClick={increment}>increment</button>
  </div>
}

const Child2 = () => {
  const {count, increment} = useCounterStore()

  return <div>
    <p>child2 count: {count.value}</p>
    <button onClick={increment}>increment</button>
  </div>
}

const CounterLab = () => {
  const [show, setShow] = useState(true)
  return <div>
    <button onClick={() => setShow(prev => !prev)}>toggle show</button>
    <Child1 />
    {show && <Child2 />}
  </div>
}

export default CounterLab