import { create } from 'zustand'

type CartItem = { id: string; name: string; price: number; qty: number }

type CartStore = {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateQty: (id: string, qty: number) => void
  clear: () => void
}
const useCartStore = create<CartStore>()((set, get) => ({
  items: [],
  addItem: (item) => {
    if (get().items.some((v) => v.id === item.id)) {
      set((prev) => ({
        items: prev.items.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + item.qty } : p,
        ),
      }))
    } else {
      set((prev) => ({ items: [...prev.items, item] }))
    }
  },
  removeItem: (id) =>
    set((prev) => ({ items: prev.items.filter((v) => v.id !== id) })),
  updateQty: (id, qty) => {
    if (qty <= 0) {
      get().removeItem(id)
    } else {
      set((prev) => ({
        items: prev.items.map((v) => (v.id === id ? { ...v, qty } : v)),
      }))
    }
  },
  clear: () => set({ items: [] }),
}))

const selectTotal = (s: CartStore) =>
  s.items.reduce((prev, next) => prev + next.qty * next.price, 0)

export { useCartStore, selectTotal }
