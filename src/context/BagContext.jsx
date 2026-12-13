import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const BagContext = createContext(null)

export function BagProvider({ children }) {
  const [items, setItems] = useState([])

  const addItem = useCallback((id, title) => {
    setItems((prev) => {
      if (prev.some((i) => i.id === id)) return prev
      return [...prev, { id, title }]
    })
  }, [])

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const toggleItem = useCallback((id, title) => {
    setItems((prev) => {
      if (prev.some((i) => i.id === id)) return prev.filter((i) => i.id !== id)
      return [...prev, { id, title }]
    })
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo(
    () => ({ items, count: items.length, addItem, removeItem, toggleItem, clear }),
    [items, addItem, removeItem, toggleItem, clear],
  )

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export function useBag() {
  const ctx = useContext(BagContext)
  if (!ctx) throw new Error('useBag must be used within BagProvider')
  return ctx
}