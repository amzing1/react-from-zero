import { useEffect, useMemo, useState } from 'react'

function getList() {
  const res: string[] = []
  for (let i = 0; i < 100000; i++) {
    res.push(crypto.randomUUID())
  }
  return res
}

const LIST = getList()

const MemoCostLab1 = () => {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((prev) => prev + 1)
    }, 1000)
    return () => {
      clearInterval(timer)
    }
  }, [])

  const now = performance.now()
  const filterList = LIST.filter((v) => v.includes('x'))
  console.log('cost1', performance.now() - now)

  return (
    <div>
      filterlist length: {filterList.length}
      <p>tick: {tick}</p>
    </div>
  )
}
const MemoCostLab2 = () => {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((prev) => prev + 1)
    }, 1000)
    return () => {
      clearInterval(timer)
    }
  }, [])

  const filterList = useMemo(() => {
    const now = performance.now()
    const res = LIST.filter((v) => v.includes('x'))
    console.log('cost2', performance.now() - now)
    return res
  }, [LIST])

  return (
    <div>
      filterlist length: {filterList.length}
      <p>tick: {tick}</p>
    </div>
  )
}
const MemoCostLab3 = () => {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((prev) => prev + 1)
    }, 1000)
    return () => {
      clearInterval(timer)
    }
  }, [])

  const filterList = useMemo(() => {
    const now = performance.now()
    const res = LIST.filter((v) => v.includes('x'))
    console.log('cost3', performance.now() - now)
    return res
  }, [LIST, {}])

  return (
    <div>
      filterlist length: {filterList.length}
      <p>tick: {tick}</p>
    </div>
  )
}

const MemoCostLab = () => {
  return (
    <div>
      <MemoCostLab1 />
      <MemoCostLab2 />
      <MemoCostLab3 />
    </div>
  )
}

export default MemoCostLab
