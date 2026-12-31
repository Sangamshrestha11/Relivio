import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../app/themeContext'
import { iconButton } from '../styles/classes'

export default function ThemeButton() {
  const { dark, toggle } = useTheme()
  const label = `Switch to ${dark ? 'light' : 'dark'} mode`
  return (
    <button type="button" className={iconButton} onClick={toggle} aria-label={label} title={label}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
