import { useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../shared/utils/storage'
import { ThemeContext } from './themeContext'

export default function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => readStorage(localStorage, 'dark', false))

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    writeStorage(localStorage, 'dark', dark)
  }, [dark])

  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark((value) => !value) }}>
      {children}
    </ThemeContext.Provider>
  )
}
