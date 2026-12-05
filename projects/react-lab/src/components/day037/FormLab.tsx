import { useActionState, useState } from 'react'
import { useFormStatus } from 'react-dom'

type SaveState =
  | { status: 'idle' }
  | { status: 'error'; message: string }
  | { status: 'success'; nickname: string }

const initialState: SaveState = { status: 'idle' }

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded bg-blue-600 px-3 py-2 text-white disabled:opacity-50"
    >
      {pending ? '正在保存…' : '保存'}
    </button>
  )
}

export default function FormLab() {
  const [name, setName] = useState('')
  const [state, formAction, isPending] = useActionState(
    saveNickname,
    initialState,
  )

  async function saveNickname(
    _previousState: SaveState,
    formData: FormData,
  ): Promise<SaveState> {
    const entry = formData.get('nickname')
    const nickname = typeof entry === 'string' ? entry.trim() : ''

    if (!nickname) {
      return { status: 'error', message: '请输入昵称。' }
    }
    if (nickname.length < 2) {
      return { status: 'error', message: '昵称字数许需要 >= 2' }
    }

    // 模拟服务端保存，留出时间观察 pending。
    await new Promise<void>((resolve) => setTimeout(resolve, 800))
    setName('')
    return { status: 'success', nickname }
  }

  return (
    <form action={formAction} className="grid max-w-sm gap-3 p-4">
      <label className="grid gap-1">
        昵称
        <input
          name="nickname"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded border px-2 py-1"
        />
      </label>
      <SubmitButton />
      <p role="status">
        {!isPending && state.status === 'error' && state.message}
        {!isPending &&
          state.status === 'success' &&
          `已保存：${state.nickname}`}
      </p>
    </form>
  )
}
