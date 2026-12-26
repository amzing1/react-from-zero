export const roles = ['member', 'admin'] as const

export type RegistrationValues = {
  email: string
  password: string
  confirmPassword: string
  nickname: string
  role: (typeof roles)[number]
}

type RegistrationPayload = Omit<RegistrationValues, 'confirmPassword'>

export const occupiedEmail = 'taken@example.com'

export async function registerAccount(
  values: RegistrationPayload,
): Promise<{ ok: true } | { ok: false; field: 'email'; message: string }> {
  await new Promise<void>((resolve) => setTimeout(resolve, 500))

  if (values.email.trim().toLowerCase() === occupiedEmail) {
    return { ok: false, field: 'email', message: '该邮箱已注册，请换一个邮箱' }
  }

  return { ok: true }
}
