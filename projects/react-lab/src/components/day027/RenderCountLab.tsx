import { memo, useMemo, useState, type ReactNode } from 'react'

interface Props {
  count: number
}
type Props2 = Props & {
  config: {
    label: string
  }
}
type Props3 = {
  children: ReactNode
}
type Props4 = Props & {
  label: string
}
const PlainChild = ({ count }: Props) => {
  console.log('render plainchild')
  return <div>plainChild: {count}</div>
}
const MemoChild = memo(({ count }: Props) => {
  console.log('render memo child')
  return <div>memoChild: {count}</div>
})
const InlinePropChild = memo(({ count, config }: Props2) => {
  console.log('render inline prop child', config.label)
  return (
    <div>
      inlinechild: {count}-{config.label}
    </div>
  )
})
const InlinePropChild2 = memo(({ count, label }: Props4) => {
  console.log('render inline prop child', label)
  return (
    <div>
      inlinechild: {count}-{label}
    </div>
  )
})
const ChildrenChild = () => {
  console.log('render children child')
  return <div>children child</div>
}
const Parent = ({ children }: Props3) => {
  const [count, setCount] = useState(0)

  const config = useMemo(() => ({label: 'memo label'}), [])
  return (
    <div>
      <div>count: {count}</div>
      <PlainChild count={3} />
      <MemoChild count={3} />
      <InlinePropChild count={3} config={{ label: 'label' }} />
      <InlinePropChild count={3} config={config} />
      <InlinePropChild2 count={3} label="label" />
      {children}
      <button onClick={() => setCount((prev) => prev + 1)}>add</button>
    </div>
  )
}

const RenderCountLab = () => {
  return (
    <Parent>
      <ChildrenChild />
    </Parent>
  )
}

export default RenderCountLab
