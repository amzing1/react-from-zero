export interface Profile {
  id: string
  name: string
  title: string
  note: string
}

export const PROFILES: Profile[] = [
  {
    id: 'u1',
    name: 'Alice',
    title: '前端工程师',
    note: '负责设计系统与组件库。',
  },
  {
    id: 'u2',
    name: 'Bob',
    title: '后端工程师',
    note: '负责 API 与数据层。',
  },
  {
    id: 'u3',
    name: 'Carol',
    title: '产品经理',
    note: '负责需求与验收。',
  },
]
