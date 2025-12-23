import { createContext, useContext } from 'react'

type ThemeProviderState = {
  theme: 'light'
  setTheme: (theme: 'light') => void
}

const ThemeContext = createContext<ThemeProviderState>({
  theme: 'light',
  setTheme: () => null,
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeContext value={{ theme: 'light', setTheme: () => null }}>
      {children}
    </ThemeContext>
  )
}

export const useTheme = () => useContext(ThemeContext)
