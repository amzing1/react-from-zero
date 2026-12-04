import { lazy, Suspense, useState, useTransition } from 'react'
import Overview from './Overview'

const Detail = lazy(async () => {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 3000)
  })
  return await import('./Detail')
})

const Tab = () => {
  const [curTab, setCurTab] = useState(0)
  const [isPending, startTransition] = useTransition()

  const toggle = () => {
    startTransition(() => setCurTab(prev => prev === 0 ? 1 : 0))
  }
  return (
    <div>
      <button onClick={() => setCurTab((prev) => (prev === 0 ? 1 : 0))}>
        toggle Tab
      </button>
      <button onClick={toggle}>
        toggle Tab transition
      </button>
      <Suspense fallback={<div>loading...</div>}>
        {isPending ? 'ispending' : ''}
        {curTab === 0 ? <Overview /> : null}
        {curTab === 1 ? <Detail /> : null}
      </Suspense>
    </div>
  )
}

export default Tab
