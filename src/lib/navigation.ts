/**
 * Navigation utility for handling external (Django) and internal (React) links
 * This helps with gradual migration from Django to React
 */

export interface NavigationConfig {
  external: boolean
  url: string
}

/**
 * Navigate to a URL, handling both internal React routes and external Django pages
 */
export function navigateTo(config: NavigationConfig) {
  if (config.external) {
    // For external links, do a full page navigation to Django
    window.location.href = config.url
  } else {
    // For internal links, TanStack Router will handle it via Link component
    // This function is mainly for programmatic navigation
    // You can extend this if needed
    return config.url
  }
}

/**
 * Check if the current user has beta UI enabled
 */
export function isBetaUIEnabled(): boolean {
  if (typeof window === 'undefined') return false
  return (window as any).DJANGO_CONTEXT?.user?.isBetaUIEnabled || false
}

/**
 * Get the legacy (Django) URL for the current page
 */
export function getLegacyUrl(): string {
  if (typeof window === 'undefined') return '/'
  return (window as any).DJANGO_CONTEXT?.legacyUrl || '/trades_report/legacy/'
}

/**
 * Toggle beta UI preference via Django API
 */
export async function toggleBetaUI(page: string, enabled: boolean): Promise<boolean> {
  try {
    const csrfToken = (window as any).DJANGO_CONTEXT?.csrfToken || ''
    
    const response = await fetch('/api/beta-ui/toggle/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      body: JSON.stringify({ page, enabled }),
    })
    
    const data = await response.json()
    return data.success
  } catch (error) {
    console.error('Failed to toggle beta UI:', error)
    return false
  }
}

/**
 * Get Django context passed from the template
 */
export function getDjangoContext() {
  if (typeof window === 'undefined') return null
  return (window as any).DJANGO_CONTEXT || null
}
