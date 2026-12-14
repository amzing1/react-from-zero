import MockModeBar from './MockModeBar'

// TODO(day052): 在这里接入 client / tasksApi / queryOptions。
// 需求见 daily/day-052.md「任务 1–4」。
const TaskLab = () => {
  return (
    <section>
      <h2>任务 052 · 数据层架构</h2>
      <MockModeBar />
      <p>TODO：实现 api/errors.ts、api/client.ts、api/tasks.ts、api/queryOptions.ts。</p>
      <p>然后在此渲染列表、详情、创建表单与错误面板。</p>
    </section>
  )
}

export default TaskLab
