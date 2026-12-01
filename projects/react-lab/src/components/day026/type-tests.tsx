import { createRef } from 'react'
import Alert from './Alert'
import Box from './Box'
import List from './List'
import type { User } from './types'

const users: User[] = [
  { id: 'u1', name: 'Ada', email: 'ada@example.com' },
]

// 仅用于类型检查，不渲染到页面
export function TypeTests() {
  const anchorRef = createRef<HTMLAnchorElement>()

  return (
    <>
      {/* 正例：合法用法必须编译通过 */}
      <Box as="a" href="/docs">
        文档
      </Box>
      <Box as="button" onClick={() => {}}>
        按钮
      </Box>
      <Box padding={16}>默认 div</Box>
      <List items={users} renderItem={(user) => <span>{user.name}</span>} />
      <List<User> items={users} renderItem={(user) => <span>{user.email}</span>} />
      <Alert variant="info">提示</Alert>
      <Alert variant="warn" actionLabel="重试" onAction={() => {}}>
        警告
      </Alert>

      {/* ref 类型跟随 as：anchorRef 只能传给 as="a" */}
      <Box as="a" ref={anchorRef} href="/docs">
        带 ref
      </Box>

      {/* 负例：非法用法必须报错 */}
      {/* @ts-expect-error button 不接受 href */}
      <Box as="button" href="/docs">
        x
      </Box>

      {/* @ts-expect-error padding 必须是 number */}
      <Box padding="8">x</Box>

      {/* @ts-expect-error warn 变体必须提供 onAction */}
      <Alert variant="warn">内容</Alert>

      {/* @ts-expect-error renderItem 参数必须是 User */}
      <List items={users} renderItem={(value: string) => <div>{value}</div>} />

      {/* @ts-expect-error items 的元素必须带 id */}
      <List items={[{ name: 'no id' }]} renderItem={() => null} />
    </>
  )
}
