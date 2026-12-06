import type { Comment } from './types'

export const fetchCommnetList = async (): Promise<Comment[]> => {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 1000)
  })
  return [
    {
      id: crypto.randomUUID(),
      user: 'wqh1',
      comment: 'i am a superman',
    },
    {
      id: crypto.randomUUID(),
      user: 'wqh2',
      comment: 'i am a looser',
    },
  ]
}

export const postComment = async (comment: Comment) => {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 2000)
  })
  return {
    id: crypto.randomUUID(),
    user: comment.user,
    comment: comment.comment,
  }
}

export const postCommentError = async (comment: Comment) => {
  await new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error('发送失败，请重试'))
    }, 2000)
  })
  return {
    id: crypto.randomUUID(),
    user: comment.user,
    comment: comment.comment,
  }
}
