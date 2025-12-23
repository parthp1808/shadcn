import { useEffect, useState } from 'react'
import { type NavItem } from '@/components/layout/types'

/**
 * Custom hook to check if a navigation item is active in a hybrid/MPA setup.
 * Uses window.location.pathname.
 */
export function useIsNavActive() {
    const [pathname, setPathname] = useState(
        typeof window !== 'undefined' ? window.location.pathname : ''
    )

    useEffect(() => {
        // Listen for history changes (in case we navigate within the same island or using pushState)
        const handleLocationChange = () => {
            setPathname(window.location.pathname)
        }

        window.addEventListener('popstate', handleLocationChange)
        return () => window.removeEventListener('popstate', handleLocationChange)
    }, [])

    const checkIsActive = (item: NavItem, mainNav = false) => {
        if (!item.url) return false

        // Exact match or match without query params
        const normalizedPath = pathname.split('?')[0]
        const normalizedUrl = item.url.split('?')[0]

        // Check if it's the current page
        if (normalizedPath === normalizedUrl) return true

        // Check if it's a child item (for collapsible groups)
        if (item.items?.some(sub => sub.url && normalizedPath === sub.url.split('?')[0])) return true

        // Main nav top-level match (e.g. /trades_report matches /trades_report/v2)
        if (mainNav && normalizedUrl !== '/' && normalizedPath.startsWith(normalizedUrl)) return true

        return false
    }

    return { pathname, checkIsActive }
}
