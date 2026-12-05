import { useTransition, useOptimistic, useState } from 'react'

const OptimisticLab = () => {
  const [count, setCount] = useState(10)
  const [errorMsg, setErrorMsg] = useState('')
  const [isPending, startTransition] = useTransition()
  const [displayCount, addDisplayCount] = useOptimistic(
    count,
    (v, increment: number) => v + increment,
  )

  function handleClick() {
    setErrorMsg('')
    startTransition(async () => {
      addDisplayCount(1)
      await new Promise((resolve) => {
        setTimeout(() => {
          resolve(true)
        }, 3000)
      })
      startTransition(() => setCount(12))
    })
  }

  function handleClick2() {
    setErrorMsg('')
    startTransition(async () => {
      addDisplayCount(1)
      try {
        await new Promise((_resolve, reject) => {
          setTimeout(() => {
            reject('error')
          }, 3000)
        })
      } catch (error) {
        setErrorMsg('点赞失败，请重试')
      }
    })
  }

  return (
    <div>
      <p>点赞数: {displayCount}</p>
      <div>
        <button onClick={handleClick} disabled={isPending}>
          {isPending ? '点赞中...' : '点赞'}
        </button>
        <button onClick={handleClick2} disabled={isPending}>
          {isPending ? '点赞中...' : '点赞(失败版)'}
        </button>
        {errorMsg && <p className='text-red-500'>{errorMsg}</p>}
      </div>
    </div>
  )
}

export default OptimisticLab
