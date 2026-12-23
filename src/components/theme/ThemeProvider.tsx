import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export const relayThemes = [
  {
    id: 'sunset-pink',
    label: 'Sunset Pink',
    description: 'Rosy brown, cream and a calm Relay teal.',
    swatches: ['#b8877d', '#0f766e', '#efd36e'],
  },
  {
    id: 'vice-cyan',
    label: 'Vice Cyan',
    description: 'Bright cyan with a playful pink edge.',
    swatches: ['#a8e2e5', '#008fa3', '#e76b8c'],
  },
  {
    id: 'neon-purple',
    label: 'Neon Purple',
    description: 'A vivid purple night with soft neon light.',
    swatches: ['#241834', '#b56dff', '#ff5f9f'],
  },
  {
    id: 'miami-peach',
    label: 'Miami Peach',
    description: 'Warm peach, teal and butter-yellow accents.',
    swatches: ['#f1b49b', '#087f78', '#e5c55a'],
  },
  {
    id: 'ocean-night',
    label: 'Ocean Night',
    description: 'Deep navy, cyan and a clear night-sky glow.',
    swatches: ['#081c2b', '#32cfc6', '#f2c95c'],
  },
  {
    id: 'blackcherry',
    label: 'Blackcherry',
    description: 'Espresso-dark surfaces with cherry highlights.',
    swatches: ['#1f1019', '#b13b5b', '#e5c35d'],
  },
] as const

export type RelayTheme = (typeof relayThemes)[number]['id']

type ThemeContextValue = {
  theme: RelayTheme
  setTheme: (theme: RelayTheme) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const storageKey = 'relay-theme'

function isRelayTheme(value: string | null): value is RelayTheme {
  return relayThemes.some((theme) => theme.id === value)
}

function getInitialTheme(): RelayTheme {
  if (typeof window === 'undefined') {
    return 'sunset-pink'
  }

  try {
    const saved = window.localStorage.getItem(storageKey)
    return isRelayTheme(saved) ? saved : 'sunset-pink'
  } catch {
    return 'sunset-pink'
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<RelayTheme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.relayTheme = theme

    try {
      window.localStorage.setItem(storageKey, theme)
    } catch {
      // The theme still applies when storage is unavailable.
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useRelayTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useRelayTheme must be used inside ThemeProvider')
  }

  return context
}
