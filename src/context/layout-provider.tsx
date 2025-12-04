import { createContext, useContext, useState } from 'react'
import { getCookie, setCookie } from '@/lib/cookies'

export type Collapsible = 'offcanvas' | 'icon' | 'none'
export type Variant = 'inset' | 'sidebar' | 'floating' | 'navbar-single' | 'navbar-dual'

// Cookie constants following the pattern from sidebar.tsx
const LAYOUT_COLLAPSIBLE_COOKIE_NAME = 'layout_collapsible'
const LAYOUT_VARIANT_COOKIE_NAME = 'layout_variant'
const LAYOUT_SIDEBAR_BG_COOKIE_NAME = 'layout_sidebar_bg'
const LAYOUT_NAVBAR_BG_COOKIE_NAME = 'layout_navbar_bg'
const LAYOUT_PAGE_BG_COOKIE_NAME = 'layout_page_bg'
const LAYOUT_COOKIE_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

// Default values
const DEFAULT_VARIANT = 'inset'
const DEFAULT_COLLAPSIBLE = 'icon'
const DEFAULT_SIDEBAR_BG = ''
const DEFAULT_NAVBAR_BG = '' // Empty = light mode
const DEFAULT_PAGE_BG = ''

type LayoutContextType = {
  resetLayout: () => void

  defaultCollapsible: Collapsible
  collapsible: Collapsible
  setCollapsible: (collapsible: Collapsible) => void

  defaultVariant: Variant
  variant: Variant
  setVariant: (variant: Variant) => void

  sidebarBg: string
  setSidebarBg: (color: string) => void

  navbarBg: string
  setNavbarBg: (color: string) => void

  pageBg: string
  setPageBg: (color: string) => void
}

const LayoutContext = createContext<LayoutContextType | null>(null)

type LayoutProviderProps = {
  children: React.ReactNode
}

export function LayoutProvider({ children }: LayoutProviderProps) {
  const [collapsible, _setCollapsible] = useState<Collapsible>(() => {
    const saved = getCookie(LAYOUT_COLLAPSIBLE_COOKIE_NAME)
    return (saved as Collapsible) || DEFAULT_COLLAPSIBLE
  })

  const [variant, _setVariant] = useState<Variant>(() => {
    const saved = getCookie(LAYOUT_VARIANT_COOKIE_NAME)
    return (saved as Variant) || DEFAULT_VARIANT
  })

  const [sidebarBg, _setSidebarBg] = useState<string>(() => {
    return getCookie(LAYOUT_SIDEBAR_BG_COOKIE_NAME) || DEFAULT_SIDEBAR_BG
  })

  const [navbarBg, _setNavbarBg] = useState<string>(() => {
    return getCookie(LAYOUT_NAVBAR_BG_COOKIE_NAME) || DEFAULT_NAVBAR_BG
  })

  const [pageBg, _setPageBg] = useState<string>(() => {
    return getCookie(LAYOUT_PAGE_BG_COOKIE_NAME) || DEFAULT_PAGE_BG
  })

  const setCollapsible = (newCollapsible: Collapsible) => {
    _setCollapsible(newCollapsible)
    setCookie(
      LAYOUT_COLLAPSIBLE_COOKIE_NAME,
      newCollapsible,
      LAYOUT_COOKIE_MAX_AGE
    )
  }

  const setVariant = (newVariant: Variant) => {
    _setVariant(newVariant)
    setCookie(LAYOUT_VARIANT_COOKIE_NAME, newVariant, LAYOUT_COOKIE_MAX_AGE)
  }

  const setSidebarBg = (color: string) => {
    _setSidebarBg(color)
    setCookie(LAYOUT_SIDEBAR_BG_COOKIE_NAME, color, LAYOUT_COOKIE_MAX_AGE)
  }

  const setNavbarBg = (color: string) => {
    _setNavbarBg(color)
    setCookie(LAYOUT_NAVBAR_BG_COOKIE_NAME, color, LAYOUT_COOKIE_MAX_AGE)
  }

  const setPageBg = (color: string) => {
    _setPageBg(color)
    setCookie(LAYOUT_PAGE_BG_COOKIE_NAME, color, LAYOUT_COOKIE_MAX_AGE)
  }

  const resetLayout = () => {
    setCollapsible(DEFAULT_COLLAPSIBLE)
    setVariant(DEFAULT_VARIANT)
    setSidebarBg(DEFAULT_SIDEBAR_BG)
    setNavbarBg(DEFAULT_NAVBAR_BG)
    setPageBg(DEFAULT_PAGE_BG)
  }

  const contextValue: LayoutContextType = {
    resetLayout,
    defaultCollapsible: DEFAULT_COLLAPSIBLE,
    collapsible,
    setCollapsible,
    defaultVariant: DEFAULT_VARIANT,
    variant,
    setVariant,
    sidebarBg,
    setSidebarBg,
    navbarBg,
    setNavbarBg,
    pageBg,
    setPageBg,
  }

  return <LayoutContext value={contextValue}>{children}</LayoutContext>
}

// Define the hook for the provider
// eslint-disable-next-line react-refresh/only-export-components
export function useLayout() {
  const context = useContext(LayoutContext)
  if (!context) {
    throw new Error('useLayout must be used within a LayoutProvider')
  }
  return context
}
