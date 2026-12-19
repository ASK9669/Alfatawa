
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

// The three possible theme preferences
type Theme = 'light' | 'dark' | 'system'

// Data shared with other components
interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  isDark: boolean
}

// Create the context
const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined,
)

// Theme provider
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('alfataawaa-theme')

    if (
      savedTheme === 'light' ||
      savedTheme === 'dark' ||
      savedTheme === 'system'
    ) {
      return savedTheme
    }

    return 'light'
  })

  const [systemDark, setSystemDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  // Listen for changes in the phone's system theme
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)',
    )

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemDark(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  // Apply the selected theme
  useEffect(() => {
    const dark =
      theme === 'dark' || (theme === 'system' && systemDark)

    document.documentElement.dataset.theme = dark ? 'dark' : 'light'

    localStorage.setItem('alfataawaa-theme', theme)
  }, [theme, systemDark])

  const isDark =
    theme === 'dark' || (theme === 'system' && systemDark)

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Custom hook for accessing the theme
export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }

  return context
}
