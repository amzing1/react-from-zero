import { memo, useCallback, useState } from 'react'

const Child1 = memo(({ onSelected }: { onSelected: (id: string) => void }) => {
  console.log('render child1')
  return (
    <div>
      <button onClick={() => onSelected(new Date().toString())}>child1</button>
    </div>
  )
})

const Child2 = memo(({ onSelected }: { onSelected: (id: string) => void }) => {
  console.log('render child2')
  return (
    <div>
      <button onClick={() => onSelected(new Date().toString())}>child2</button>
    </div>
  )
})

const Child3 = memo(({ log }: { log: () => void }) => {
  console.log('render child3')
  return (
    <div>
      <button onClick={log}>child3 log</button>
    </div>
  )
})

const CallbackLab = () => {
  const [id, setId] = useState('0')
  const [count, setCount] = useState(0)

  const onSelectMemo = useCallback(
    (id: string) => {
      setId(id)
    },
    [setId],
  )
  // useCallback 只稳定函数身份，不保证读到最新值。
  const log = useCallback(() => {
    console.log(count)
  }, [])

  return (
    <div>
      <p>
        id: {id} ---- count: {count}
      </p>
      <Child1 onSelected={(id: string) => setId(id)} />
      <Child2 onSelected={onSelectMemo} />
      <Child3 log={log} />
      <button onClick={() => setCount((prev) => prev + 1)}>add</button>
    </div>
  )
}

export default CallbackLab
