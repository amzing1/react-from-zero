import { Suspense, use, useMemo, useState } from 'react'
import ErrorBoundary from '../day023/ErrorBoundary'
import { CurrencyContext, useCurrencyContext } from './CurrencyContext'

type OrderDetail = {
  id: string
  name: string
  desc: string
}
const loadOrderDetail = async () => {
  await new Promise((resolve) => {
    console.log('发起请求')
    setTimeout(() => {
      resolve(true)
    }, 2000)
  })
  return {
    id: crypto.randomUUID(),
    name: '订单1',
    desc: '订单描述',
  }
}

const loadOrderDetailError = async () => {
  console.log('发起错误请求')
  await new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error('加载失败，请重试'))
    }, 2000)
  })
}

const OrderDetail = ({
  loadPromise,
}: {
  loadPromise: Promise<OrderDetail | void> | null
}) => {
  const [show, setShow] = useState(false)
  const details = loadPromise ? use(loadPromise) : null

  return (
    <div>
      {details ? (
        <div>
          name: {details.name}; <br />
          desc: {details.desc} <br />
          <button onClick={() => setShow((prev) => !prev)}>toggle show</button>
          <p>{show ? use(CurrencyContext)?.value : null}</p>
        </div>
      ) : null}
    </div>
  )
}

const UseLab = () => {
  const [count, setCount] = useState(10)
  const [loadPromise, setLoadPromise] =
    useState<Promise<OrderDetail | void> | null>(null)
  const currencyContext = useMemo(
    () => ({
      value: count,
      handleChange: setCount,
    }),
    [count, setCount],
  )
  return (
    <CurrencyContext value={currencyContext}>
      <div>
        <h1>订单详情页</h1>
        <button onClick={() => setLoadPromise(loadOrderDetail())}>加载</button>
        <button
          className="ml-4 text-pink-500"
          onClick={() => setLoadPromise(loadOrderDetailError())}
        >
          失败版加载
        </button>

        <ErrorBoundary
          fallback={(error, reset) => (
            <div>
              <p>error: {error.message}</p>
              <button
                onClick={() => {
                  reset()
                  setLoadPromise(loadOrderDetail())
                }}
              >
                reset
              </button>
            </div>
          )}
        >
          <Suspense fallback={<div>loading...</div>}>
            <OrderDetail loadPromise={loadPromise} />
          </Suspense>
        </ErrorBoundary>
      </div>
    </CurrencyContext>
  )
}

export default UseLab
