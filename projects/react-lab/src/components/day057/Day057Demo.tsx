import { useEffect, useRef, useState } from 'react'
import {
  occupiedEmail,
  registerAccount,
  roles,
  type RegistrationValues,
} from './registration'
import { Controller, useForm, useWatch, type Control } from 'react-hook-form'
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

type Step = 'account' | 'profile'
type Role = RegistrationValues['role']

const fieldClass = 'mt-1 block w-full rounded border border-slate-300 px-3 py-2'
const buttonClass = 'rounded bg-slate-900 px-4 py-2 text-white'

function RoleSelect({
  value,
  onValueChange,
}: {
  value: Role
  onValueChange: (value: Role) => void
}) {
  return (
    <select
      id="day057-role"
      className={fieldClass}
      value={value}
      onChange={(event) => {
        const role = roles.find((option) => option === event.target.value)
        if (role) onValueChange(role)
      }}
    >
      <option value="member">成员</option>
      <option value="admin">管理员</option>
    </select>
  )
}

function PasswordStrength({
  control,
}: {
  control: Control<RegistrationValues>
}) {
  const password = useWatch({ control, name: 'password', defaultValue: '' })

  if (!password) return null
  return <p>密码长度：{password.length} / 8</p>
}

export default function Day057Demo() {
  const [step, setStep] = useState<Step>('account')
  const pendingFocus = useRef<'email' | null>(null)

  // TODO 1: 定义 schema，初始化 useForm 和 resolver。两个步骤共用实例。
  const schema = z
    .object({
      email: z.email('请输入正确的邮箱格式'),
      password: z.string().min(8, '密码至少8位'),
      confirmPassword: z.string().min(1, '请重新输入密码'),
      nickname: z.string().trim().min(1, '请输入有效的昵称'),
      role: z.enum(['member', 'admin'], '请选择角色'),
    })
    .refine(({ password, confirmPassword }) => password === confirmPassword, {
      path: ['confirmPassword'],
      message: '两次输入的密码不一致',
    })
  const {
    register,
    handleSubmit,
    trigger,
    formState,
    control,
    setFocus,
    setError,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      nickname: '',
      role: 'member' as Role,
    },
  })

  useEffect(() => {
    if (!pendingFocus.current || step !== 'account') {
      return
    }

    const field = pendingFocus.current
    setFocus(field)
    pendingFocus.current = null
  }, [setFocus, step])
  // TODO 2: 接管下一步按钮，校验当前步骤；为提交绑定 handleSubmit。
  const gotoNext = async () => {
    const isValid = await trigger(['email', 'password', 'confirmPassword'])
    if (isValid) {
      setStep('profile')
    }
  }

  const onSubmit = async (data: any) => {
    const res = await registerAccount(data)

    if (!res.ok) {
      pendingFocus.current = res.field
      setError(res.field, {
        message: res.message,
        type: 'server',
      })
      setStep('account')
    }
  }
  // TODO 3: 调用 registerAccount，处理邮箱错误、返回第一步和挂载后聚焦。
  return (
    <main className="mx-auto max-w-lg space-y-4 p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">注册账户</h1>
        <p className="text-sm text-slate-600">
          模拟被占用的邮箱为 {occupiedEmail}。
        </p>
      </header>

      <form
        noValidate
        className="space-y-4 rounded-lg border border-slate-200 p-5"
        onSubmit={handleSubmit(onSubmit)}
      >
        {step === 'account' ? (
          <fieldset className="space-y-3">
            <legend className="mb-2 font-medium">第 1 步 · 账户信息</legend>
            {/* TODO: 用 register 接入原生字段，并渲染字段错误。 */}
            <label className="block">
              邮箱
              <input
                key="email"
                className={fieldClass}
                type="email"
                autoComplete="email"
                {...register('email')}
              />
              {formState.errors.email && (
                <p className="bg-red-500">{formState.errors.email.message}</p>
              )}
            </label>
            <label className="block">
              密码
              <input
                key="password"
                className={fieldClass}
                {...register('password')}
                type="password"
                autoComplete="new-password"
              />
              {formState.errors.password && (
                <p className="bg-red-500">
                  {formState.errors.password.message}
                </p>
              )}
            </label>
            <PasswordStrength control={control} />
            <label className="block">
              确认密码
              <input
                key="confirmPassword"
                className={fieldClass}
                {...register('confirmPassword')}
                type="password"
                autoComplete="new-password"
              />
              {formState.errors.confirmPassword && (
                <p className="bg-red-500">
                  {formState.errors.confirmPassword.message}
                </p>
              )}
            </label>
          </fieldset>
        ) : (
          <fieldset className="space-y-3">
            <legend className="mb-2 font-medium">第 2 步 · 个人资料</legend>
            <label className="block">
              昵称
              <input
                key="nickname"
                className={fieldClass}
                {...register('nickname')}
                autoComplete="nickname"
              />
              {formState.errors.nickname && (
                <p className="bg-red-500">
                  {formState.errors.nickname.message}
                </p>
              )}
            </label>
            <div>
              <label htmlFor="day057-role">角色</label>
              {/* TODO: 用 Controller 替换预览值与空回调。 */}
              <Controller
                name="role"
                control={control}
                render={({ field }) => (
                  <div>
                    <RoleSelect
                      value={field.value}
                      onValueChange={field.onChange}
                    />
                    {formState.errors.role && (
                      <p className="bg-red-500">
                        {formState.errors.role.message}
                      </p>
                    )}
                  </div>
                )}
              ></Controller>
            </div>
          </fieldset>
        )}

        <div className="flex gap-3">
          {step === 'account' ? (
            <button className={buttonClass} type="button" onClick={gotoNext}>
              下一步
            </button>
          ) : (
            <>
              <button
                className="rounded border px-4 py-2"
                type="button"
                onClick={() => setStep('account')}
              >
                上一步
              </button>
              <button className={buttonClass} type="submit">
                提交注册
              </button>
            </>
          )}
        </div>
      </form>
    </main>
  )
}
