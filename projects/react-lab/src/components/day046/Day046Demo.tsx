import JotaiLab from './JotaiLab'
import XStateLab from './XStateLab'

const Day046Demo = () => (
  <div
    style={{
      padding: 24,
      display: 'grid',
      gap: 24,
      fontFamily: 'system-ui, sans-serif',
    }}
  >
    <h2 style={{ margin: 0 }}>Day 046 · Jotai 与 XState 概览</h2>
    <p style={{ margin: 0, color: '#555', fontSize: 13 }}>
      mini-jotai 演示 atom 级订阅与派生依赖；XStateLab 用 useReducer
      对照状态机建模，代码块展示等价的 XState v5 写法。
    </p>
    <JotaiLab />
    <XStateLab />
  </div>
)

export default Day046Demo
