import { useEffect, useReducer, useState } from 'react'

type UploadState =
  | { status: 'idle' }
  | { status: 'uploading'; fileName: string; progress: number }
  | { status: 'success'; fileName: string }
  | { status: 'failed'; fileName: string; error: string }

type UploadEvent =
  | { type: 'START'; fileName: string }
  | { type: 'PROGRESS' }
  | { type: 'FAIL'; message: string }
  | { type: 'RESET' }

const initialState: UploadState = { status: 'idle' }

function uploadReducer(state: UploadState, event: UploadEvent): UploadState {
  switch (event.type) {
    case 'START':
      if (state.status === 'uploading') return state
      return {
        status: 'uploading',
        fileName: event.fileName,
        progress: 0,
      }
    case 'PROGRESS': {
      if (state.status !== 'uploading') return state
      const progress = Math.min(100, state.progress + 10)
      if (progress >= 100) {
        return { status: 'success', fileName: state.fileName }
      }
      return { ...state, progress }
    }
    case 'FAIL':
      if (state.status !== 'uploading') return state
      return { status: 'failed', fileName: state.fileName, error: event.message }
    case 'RESET':
      return initialState
    default: {
      const exhaustive: never = event
      return exhaustive
    }
  }
}

const XSTATE_SNIPPET = `// XState v5 等价建模（仅对照，不运行）
const uploadMachine = setup({
  types: {
    context: {} as { fileName: string; progress: number; error: string | null },
    events: {} as
      | { type: 'START'; fileName: string }
      | { type: 'PROGRESS' }
      | { type: 'DONE' }
      | { type: 'FAIL'; message: string }
      | { type: 'RESET' },
  },
}).createMachine({
  id: 'upload',
  initial: 'idle',
  context: { fileName: '', progress: 0, error: null },
  states: {
    idle: {
      on: {
        START: {
          target: 'uploading',
          actions: assign({
            fileName: ({ event }) => event.fileName,
            progress: 0,
            error: null,
          }),
        },
      },
    },
    uploading: {
      on: {
        PROGRESS: {
          actions: assign({
            progress: ({ context }) => Math.min(100, context.progress + 10),
          }),
        },
        DONE: 'success',
        FAIL: {
          target: 'failed',
          actions: assign({ error: ({ event }) => event.message }),
        },
      },
    },
    success: { on: { RESET: 'idle' } },
    failed: { on: { START: 'uploading', RESET: 'idle' } },
  },
})`

const XStateLab = () => {
  const [fileName, setFileName] = useState('report.pdf')
  const [state, dispatch] = useReducer(uploadReducer, initialState)

  useEffect(() => {
    if (state.status !== 'uploading') return
    const timer = window.setInterval(() => dispatch({ type: 'PROGRESS' }), 250)
    return () => window.clearInterval(timer)
  }, [state.status])

  const start = () => {
    const name = fileName.trim()
    if (!name) return
    dispatch({ type: 'START', fileName: name })
  }

  return (
    <section style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
      <h3 style={{ marginTop: 0 }}>XStateLab · 上传流程状态机（useReducer 对照）</h3>
      <p style={{ color: '#555', fontSize: 13 }}>
        状态互斥：idle / uploading / success / failed；文件名、进度、错误是数据。
        状态机把「当前阶段」和「携带的数据」分开，非法转移在 reducer 层被忽略。
      </p>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          value={fileName}
          onChange={(event) => setFileName(event.target.value)}
          disabled={state.status === 'uploading'}
          style={{ padding: 6 }}
        />
        <button onClick={start} disabled={state.status === 'uploading' || !fileName.trim()}>
          开始上传
        </button>
        <button onClick={() => dispatch({ type: 'RESET' })}>重置</button>
      </div>

      <p style={{ margin: '8px 0' }}>
        当前状态：<code>{state.status}</code>
        {state.status === 'uploading'
          ? ` · 进度 ${state.progress}% · ${state.fileName}`
          : ''}
      </p>

      {state.status === 'uploading' ? (
        <>
          <progress value={state.progress} max={100} style={{ width: '100%' }} />
          <button
            onClick={() =>
              dispatch({ type: 'FAIL', message: '模拟上传失败（500）' })
            }
            style={{ marginTop: 8 }}
          >
            模拟失败
          </button>
        </>
      ) : null}

      {state.status === 'success' ? (
        <p style={{ color: 'green' }}>上传成功：{state.fileName}</p>
      ) : null}

      {state.status === 'failed' ? (
        <p style={{ color: 'crimson' }}>
          {state.error}；文件：{state.fileName}
        </p>
      ) : null}

      <details style={{ marginTop: 12 }}>
        <summary>等价的 XState v5 代码（不运行）</summary>
        <pre
          style={{
            background: '#f6f6f6',
            padding: 12,
            overflow: 'auto',
            fontSize: 12,
          }}
        >
          {XSTATE_SNIPPET}
        </pre>
      </details>
    </section>
  )
}

export default XStateLab
