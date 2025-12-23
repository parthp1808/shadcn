import { createContext, useContext, useState } from 'react'
import { getCookie, setCookie } from '@/lib/cookies'

export type Variant = 'sidebar' | 'dual-navbar' | 'floating' | 'inset' | 'navbar-single' | 'navbar-dual'
export type Collapsible = 'offcanvas' | 'icon' | 'none'

// Cookie constants
const LAYOUT_VARIANT_COOKIE_NAME = 'layout_variant'
const LAYOUT_COLLAPSIBLE_COOKIE_NAME = 'layout_collapsible'
const LAYOUT_NAVBAR_THEME_COOKIE_NAME = 'layout_navbar_theme'
const LAYOUT_COOKIE_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

// Default values
const DEFAULT_VARIANT: Variant = 'sidebar'
const DEFAULT_COLLAPSIBLE: Collapsible = 'offcanvas'

type LayoutContextType = {
  variant: Variant
  setVariant: (variant: Variant | string) => void
  defaultVariant: Variant

  collapsible: Collapsible
  setCollapsible: (collapsible: Collapsible) => void
  defaultCollapsible: Collapsible

  sidebarBg: string
  setSidebarBg: (bg: string) => void

  navbarBg: string
  setNavbarBg: (bg: string) => void

  pageBg: string
  setPageBg: (bg: string) => void

  toggleVariant: () => void
  resetLayout: () => void
}

const LayoutContext = createContext<LayoutContextType | null>(null)

type LayoutProviderProps = {
  children: React.ReactNode
}

export function LayoutProvider({ children }: LayoutProviderProps) {
  const [variant, _setVariant] = useState<Variant>(() => {
    const saved = getCookie(LAYOUT_VARIANT_COOKIE_NAME)
    return (saved as Variant) || DEFAULT_VARIANT
  })

  const [collapsible, _setCollapsible] = useState<Collapsible>(() => {
    const saved = getCookie(LAYOUT_COLLAPSIBLE_COOKIE_NAME)
    return (saved as Collapsible) || DEFAULT_COLLAPSIBLE
  })

  const [sidebarBg, setSidebarBg] = useState('')
  const [navbarBg, _setNavbarBg] = useState(() => {
    return getCookie(LAYOUT_NAVBAR_THEME_COOKIE_NAME) || 'light'
  })
  const [pageBg, setPageBg] = useState('')

  const setVariant = (newVariant: Variant | string) => {
    const v = newVariant as Variant
    _setVariant(v)
    setCookie(LAYOUT_VARIANT_COOKIE_NAME, v, LAYOUT_COOKIE_MAX_AGE)
  }

  const setCollapsible = (newCollapsible: Collapsible) => {
    _setCollapsible(newCollapsible)
    setCookie(LAYOUT_COLLAPSIBLE_COOKIE_NAME, newCollapsible, LAYOUT_COOKIE_MAX_AGE)
  }

  const setNavbarBg = (bg: string) => {
    _setNavbarBg(bg)
    setCookie(LAYOUT_NAVBAR_THEME_COOKIE_NAME, bg, LAYOUT_COOKIE_MAX_AGE)
  }

  const toggleVariant = () => {
    const newVariant = variant === 'sidebar' ? 'dual-navbar' : 'sidebar'
    setVariant(newVariant)
  }

  const resetLayout = () => {
    setVariant(DEFAULT_VARIANT)
    setCollapsible(DEFAULT_COLLAPSIBLE)
    setSidebarBg('')
    setNavbarBg('')
    setPageBg('')
  }

  const contextValue: LayoutContextType = {
    variant,
    setVariant,
    defaultVariant: DEFAULT_VARIANT,
    collapsible,
    setCollapsible,
    defaultCollapsible: DEFAULT_COLLAPSIBLE,
    sidebarBg,
    setSidebarBg,
    navbarBg,
    setNavbarBg,
    pageBg,
    setPageBg,
    toggleVariant,
    resetLayout,
  }

  return <LayoutContext value={contextValue}>{children}</LayoutContext>
}

export function useLayout() {
  const context = useContext(LayoutContext)
  if (!context) {
    throw new Error('useLayout must be used within a LayoutProvider')
  }
  return context
}
