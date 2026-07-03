import { useCallback, useEffect, useMemo, useState } from 'react'
import { ThemeContext } from '../hooks/useTheme'

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark')
  const isDarkMode = theme === 'dark'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [theme, isDarkMode])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  const value = useMemo(
    () => ({
      theme,
      isDarkMode,
      setTheme,
      toggleTheme,
    }),
    [theme, isDarkMode, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export default ThemeProvider
