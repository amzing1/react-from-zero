import { describe, expect, it } from 'vitest'
import NoteBoard from './NoteBoard'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('NoteBoard', () => {
  it('初始渲染展示全部笔记与数量', () => {
    render(<NoteBoard />)
    expect(screen.getAllByRole('heading')).toHaveLength(8)
    expect(screen.getByText('共 8 条')).toBeInTheDocument()
  })

  it('按标题搜索后只显示匹配项', async () => {
    const user = userEvent.setup()
    render(<NoteBoard />)
    await user.type(screen.getByRole('textbox', { name: '搜索' }), 'key')
    expect(
      screen.getByRole('heading', { name: 'key 是身份，不是位置' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: '状态是快照' }),
    ).not.toBeInTheDocument()
    expect(screen.getByText('共 1 条')).toBeInTheDocument()
  })

  it('标签筛选', async () => {
    const user = userEvent.setup()
    render(<NoteBoard />)
    await user.click(screen.getByRole('button', { name: 'Vue' }))
    expect(
      screen.getByRole('heading', { name: 'Vue 与 React 的更新粒度' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'React 的渲染模型' }),
    ).not.toBeInTheDocument()
    expect(screen.getByText('共 1 条')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Vue' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('组合筛选', async () => {
    const user = userEvent.setup()
    render(<NoteBoard />)
    await user.type(screen.getByRole('textbox', { name: '搜索' }), 'key')
    await user.click(screen.getByRole('button', { name: 'React' }))
    expect(
      screen.getByRole('heading', { name: 'key 是身份，不是位置' }),
    ).toBeInTheDocument()
    expect(screen.getByText('共 1 条')).toBeInTheDocument()
  })

  it('空状态与清除', async () => {
    const user = userEvent.setup()
    render(<NoteBoard />)
    await user.type(screen.getByRole('textbox', { name: '搜索' }), 'zzz')
    expect(screen.getByText('没有结果')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '清除筛选' }))
    expect(screen.getByRole('textbox', { name: '搜索' })).toHaveValue('')
    expect(screen.getAllByRole('heading')).toHaveLength(8)
    expect(screen.queryByText('没有结果')).not.toBeInTheDocument()
  })
})
