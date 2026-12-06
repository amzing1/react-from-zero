import { useState } from 'react'

type Product = { id: number; name: string }

const products: Product[] = [
  { id: 1, name: '机械键盘' },
  { id: 2, name: '无线鼠标' },
  { id: 3, name: '便携显示器' },
]

function Results({ items }: { items: Product[] }) {
  if (items.length === 0) return <p>没有匹配的商品</p>

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  )
}

export default function CompilerLab() {
  const [query, setQuery] = useState('')
  const [showHelp, setShowHelp] = useState(false)
  const matches = products.filter((product) => product.name.includes(query))

  return (
    <section>
      <h1>商品搜索</h1>
      <label>
        商品名
        <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <button type="button" onClick={() => setShowHelp((visible) => !visible)}>
        切换帮助
      </button>
      {showHelp && <p>输入商品名进行搜索</p>}
      <Results items={matches} />
    </section>
  )
}
