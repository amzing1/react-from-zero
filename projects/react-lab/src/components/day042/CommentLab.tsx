import { useEffect, useOptimistic, useState, useTransition } from 'react'
import { fetchCommnetList, postComment, postCommentError } from './api'
import { type Comment } from './types'

const CommentLab = () => {
  const [commentList, setCommentList] = useState<Comment[]>([])
  const [inputValue, setInputValue] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [isPending, startTransition] = useTransition()
  const [displayCommnetList, addDisplayComment] = useOptimistic(
    commentList,
    (v, t: Comment) => [t, ...v],
  )

  useEffect(() => {
    const reqList = async () => {
      const data = await fetchCommnetList()
      setCommentList(data)
    }
    reqList()
  }, [])

  const handleSend = (mockError = false) => {
    setErrorMsg('')
    startTransition(async () => {
      const startValue = inputValue
      const comment: Comment = {
        id: crypto.randomUUID(),
        user: 'wqh3',
        comment: startValue,
        pending: true,
      }
      addDisplayComment(comment)
      try {
        const res = mockError
          ? await postCommentError(comment)
          : await postComment(comment)
        setCommentList((prev) => [res, ...prev])
        if (startValue === inputValue) {
          setInputValue('')
        }
      } catch (error) {
        setErrorMsg(error instanceof Error ? error.message : String(error))
      }
    })
  }
  return (
    <div className="p-6 space-y-4">
      <div className="w-full h-150 p-4 rounded-2xl bg-blue-300 text-white">
        {displayCommnetList.map((v) => (
          <div key={v.id} className="flex gap-2">
            <span className="text-lg">{v.user}</span>
            <p className="flex items-center">
              {v.comment}
              {v.pending && (
                <span className="text-sm text-gray-300"> (发送中)</span>
              )}
            </p>
          </div>
        ))}
      </div>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="border border-solid border-amber-300 rounded-lg p-2 w-200 block"
      />
      <div className="flex gap-6">
        <button
          disabled={isPending}
          onClick={() => handleSend(false)}
          className="cursor-pointer px-4 py-2 rounded-md bg-pink-400 hover:bg-pink-300 text-white"
        >
          {isPending ? '发送中' : '发送评论'}
        </button>
        <button
          disabled={isPending}
          onClick={() => handleSend(true)}
          className="cursor-pointer px-4 py-2 rounded-md bg-pink-400 hover:bg-pink-300 text-white"
        >
          {isPending ? '发送中' : '模拟发送失败'}
        </button>
      </div>
      {errorMsg && (
        <div className="px-4 py-2 bg-red-500 rounded-lg text-white">
          {errorMsg}
        </div>
      )}
    </div>
  )
}

export default CommentLab
