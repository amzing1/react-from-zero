import { useEffect, useState } from 'react'

/**
 * 把状态持久化到 localStorage。
 * - key 视为稳定值；需要切换 key 时，给使用它的组件加 key 重新挂载
 * - 读取失败 / JSON 非法 / 写入失败都降级为内存状态
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue
    try {
      const raw = window.localStorage.getItem(key)
      return raw === null ? initialValue : (JSON.parse(raw) as T)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // 配额满 / 隐私模式 / 循环引用：降级为内存状态
    }
  }, [key, value])

  return [value, setValue] as const
}
