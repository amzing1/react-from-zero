import { selectTotal, useCartStore } from './cartStore'

const PRODUCTS = [
  { id: 'apple', name: '苹果', price: 3 },
  { id: 'banana', name: '香蕉', price: 5 },
  { id: 'coffee', name: '咖啡豆', price: 88 },
]

const CartLab = () => {
  const items = useCartStore((s) => s.items)
  const addItem = useCartStore((s) => s.addItem)
  const removeItem = useCartStore((s) => s.removeItem)
  const updateQty = useCartStore((s) => s.updateQty)
  const clear = useCartStore((s) => s.clear)
  const total = useCartStore(selectTotal)

  return (
    <section>
      <h3>购物车（selector 订阅）</h3>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {PRODUCTS.map((p) => (
          <button key={p.id} onClick={() => addItem({ ...p, qty: 1 })}>
            加入 {p.name}（¥{p.price}）
          </button>
        ))}
        <button onClick={clear}>清空</button>
      </div>
      {items.length === 0 ? (
        <p>购物车为空——连点同一商品两次，观察 qty 合并而不是出现两行。</p>
      ) : (
        <ul style={{ paddingLeft: 20 }}>
          {items.map((item) => (
            <li key={item.id} style={{ marginBottom: 6 }}>
              {item.name} · ¥{item.price} ·
              <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
              <span style={{ margin: '0 6px' }}>{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
              <button onClick={() => removeItem(item.id)} style={{ marginLeft: 8 }}>
                删除
              </button>
              <span style={{ marginLeft: 8 }}>小计 ¥{item.price * item.qty}</span>
            </li>
          ))}
        </ul>
      )}
      <p>
        总价：<strong>¥{total}</strong>（selectTotal 派生，不在 state 里）
      </p>
    </section>
  )
}

export default CartLab
