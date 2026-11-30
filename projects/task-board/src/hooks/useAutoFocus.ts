import { useEffect, useRef } from "react"

export const useAutoFocus = <T extends HTMLElement>() => {
  const autoFocusRef = useRef<T | null>(null)

  useEffect(() => {
    autoFocusRef.current?.focus()
  }, [])

  return autoFocusRef
}