import Alert from './Alert'
import Box from './Box'
import List from './List'
import type { Task, User } from './types'

const users: User[] = [
  { id: 'u1', name: 'Ada', email: 'ada@example.com' },
  { id: 'u2', name: 'Linus', email: 'linus@example.com' },
]

const tasks: Task[] = [
  { id: 't1', title: '设计组件 API', status: 'doing' },
  { id: 't2', title: '补类型测试', status: 'todo' },
  { id: 't3', title: '接入 App', status: 'done' },
]

const Day026Demo = () => {
  return (
    <section>
      <h3>泛型 List：类型从 items 推断</h3>
      <List
        items={users}
        empty="暂无用户"
        renderItem={(user) => (
          <span>
            {user.name} · {user.email}
          </span>
        )}
      />
      <List
        items={tasks}
        renderItem={(task) => (
          <span>
            {task.title}（{task.status}）
          </span>
        )}
      />

      <h3>多态 Box：as 决定 props 与 ref</h3>
      <Box as="a" href="#day026" padding={8}>
        我是链接
      </Box>
      <Box as="button" padding={8} onClick={() => console.log('box button')}>
        我是按钮
      </Box>
      <Box padding={8}>我是 div</Box>

      <h3>判别联合 Alert：非法组合编译不过</h3>
      <Alert variant="info">这是一条提示</Alert>
      <Alert
        variant="warn"
        actionLabel="重试"
        onAction={() => console.log('retry')}
      >
        这是一条警告
      </Alert>
    </section>
  )
}

export default Day026Demo
