import {
  data,
  redirect,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from 'react-router'
import { createTask, getTask, listTasks, toggleTask } from './api'

function missingTask() {
  return new Response('任务不存在', { status: 404 })
}

export function tasksLoader({ request }: LoaderFunctionArgs) {
  return listTasks(new URL(request.url).searchParams.get('filter') ?? 'all')
}

export async function taskLoader({ params }: LoaderFunctionArgs) {
  const task = params.taskId ? await getTask(params.taskId) : null
  if (!task) throw missingTask()
  return task
}

export async function createTaskAction({ request }: ActionFunctionArgs) {
  const title = (await request.formData()).get('title')
  if (typeof title !== 'string' || !title.trim()) {
    return data({ error: '标题不能为空' }, { status: 400 })
  }
  const task = await createTask(title.trim())
  return redirect('/tasks/' + task.id)
}

export async function toggleTaskAction({
  request,
  params,
}: ActionFunctionArgs) {
  const form = await request.formData()
  if (form.get('intent') !== 'toggle') {
    return data({ error: '不支持的任务操作' }, { status: 400 })
  }
  const task = params.taskId ? await toggleTask(params.taskId) : null
  if (!task) throw missingTask()
  return { ok: true }
}
