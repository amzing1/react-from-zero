import { Provider } from 'react-redux'
import QueryLab from './QueryLab'
import TaskBoard from './TaskBoard'
import { store } from './store'

const Day045Demo = () => (
  <Provider store={store}>
    <div
      style={{
        padding: 24,
        display: 'grid',
        gap: 16,
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <h2 style={{ margin: 0 }}>Day 045 · Redux Toolkit 与 RTK Query</h2>
      <p style={{ margin: 0, color: '#555', fontSize: 13 }}>
        任务板演示 createSlice / createAsyncThunk 三态；Query Lab 演示 RTK Query
        的缓存去重与 tags 失效。
      </p>
      <TaskBoard />
      <QueryLab />
    </div>
  </Provider>
)

export default Day045Demo
