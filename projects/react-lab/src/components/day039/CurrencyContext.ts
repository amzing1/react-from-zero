import { createContext, useContext } from "react";

type CurrencyContextValue = {
  value: number
  handleChange: (value: number) => void
}
const CurrencyContext = createContext<CurrencyContextValue | null>(null)

const useCurrencyContext = () => {
  const context = useContext(CurrencyContext)
  if (!context) {
    throw new Error('currency context is null')
  }
  return context
}

export {
  CurrencyContext,
  useCurrencyContext
}