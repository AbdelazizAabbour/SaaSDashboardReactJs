import React from 'react'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeSwitcher(){
  const { theme, toggle } = useTheme()
  return (
    <button onClick={toggle} className="btn">
      {theme === 'light' ? 'Dark' : 'Light'}
    </button>
  )
}
