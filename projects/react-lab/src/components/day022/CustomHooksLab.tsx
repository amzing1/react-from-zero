import DebounceLab from './DebounceLab'
import FetchLab from './FetchLab'
import SearchLab from './SearchLab'
import StorageLab from './StorageLab'

const CustomHooksLab = () => {
  return (
    <div>
      <h2>Day 022 · 自定义 Hook 库</h2>
      <p>
        打开控制台观察 render 与请求日志；StrictMode
        下日志成对出现属正常现象。
      </p>
      <DebounceLab />
      <StorageLab />
      <FetchLab />
      <SearchLab />
    </div>
  )
}

export default CustomHooksLab
