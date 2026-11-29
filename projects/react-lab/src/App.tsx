import { lazy, Suspense } from 'react'
import BuggyCounter from './components/day023/BuggyCounter'
import ErrorBoundary from './components/day023/ErrorBoundary'
import Loading from './components/day023/Loading'

const EventErrorDemo = lazy(async () => {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 3000)
  })
  return import('./components/day023/EventErrorDemo')
})

function App() {
  return (
    <div>
      <ErrorBoundary
        fallback={(error, reset) => (
          <div>
            {error.message}
            <button onClick={reset}>retry</button>
          </div>
        )}
      >
        <BuggyCounter />
        <Suspense fallback={<Loading />}>
          <EventErrorDemo />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default App
