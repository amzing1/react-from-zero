import CartLab from './CartLab'
import RenderCountLab from './renderCountLab'
import ThemeLab from './ThemeLab'

const Day044Demo = () => (
  <div
    style={{
      padding: 24,
      display: 'grid',
      gap: 24,
      fontFamily: 'system-ui, sans-serif',
    }}
  >
    <h2 style={{ margin: 0 }}>Day 044 · Zustand 深入</h2>
    <CartLab />
    <ThemeLab />
    <section>
      <h3>渲染次数实验（看每个 child 后面的计数）</h3>
      <p style={{ fontSize: 13 }}>
        点 actionA：child2 / child4 计数 +1，child5 不动；点 actionC：只有
        child1 增加。挂载 child3（朴素对象 selector）会触发 v5 的 getSnapshot
        警告与无限重渲染，已被 ErrorBoundary 拦截。
      </p>
      <RenderCountLab />
    </section>
  </div>
)

export default Day044Demo
