import CallbackLab from './CallbackLab'
import ContextMemoLab from './ContextMemoLab'
import ProfilerLab from './ProfilerLab'
import RenderCountLab from './RenderCountLab'

const Day027Demo = () => {
  return (
    <section>
      <h3>1. 重渲染与 bailout</h3>
      <RenderCountLab />

      {/* MemoCostLab 每秒打印耗时日志，需要观察时再取消注释 */}
      {/* <MemoCostLab /> */}

      <h3>2. useCallback 与 stale closure</h3>
      <CallbackLab />

      <h3>3. Context 与 memo</h3>
      <ContextMemoLab />

      <h3>4. Profiler</h3>
      <ProfilerLab />
    </section>
  )
}

export default Day027Demo
