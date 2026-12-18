import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const FavoritesContext = createContext(null)
const KEY = 'is:favorites'

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(ids))
  }, [ids])

  const toggle = useCallback(
    (id) => setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id])),
    []
  )
  const isFavorite = useCallback((id) => ids.includes(id), [ids])

  return <FavoritesContext.Provider value={{ ids, toggle, isFavorite }}>{children}</FavoritesContext.Provider>
}

export const useFavorites = () => useContext(FavoritesContext)
