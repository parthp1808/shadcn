import { type QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Toaster } from '@/components/ui/sonner'
import { NavigationProgress } from '@/components/navigation-progress'
import { getCookie } from '@/lib/cookies'
import { LayoutProvider, useLayout } from '@/context/layout-provider'
import { SearchProvider } from '@/context/search-provider'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { TopNavbar } from '@/components/layout/top-navbar'
import { DualNavbar } from '@/components/layout/dual-navbar'
import { SkipToMain } from '@/components/skip-to-main'
import { ThemeSwitch } from '@/components/theme-switch'
import { ConfigDrawer } from '@/components/config-drawer'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { DataPipelineStatus } from '@/components/data-pipeline-status'
import { DataDateSelector } from '@/components/data-date-selector'
import { DataDateProvider } from '@/context/data-date-provider'

function GeneralError() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-red-600">Error</h1>
      <p className="text-lg">Something went wrong</p>
    </div>
  )
}

function NotFoundError() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-red-600">404</h1>
      <p className="text-lg">Page Not Found</p>
    </div>
  )
}

function RootLayout() {
  const { variant, pageBg, navbarBg } = useLayout()
  const defaultOpen = getCookie('sidebar_state') !== 'false'
  
  const isNavbarLayout = variant === 'navbar-single' || variant === 'navbar-dual'
  const isFloating = variant === 'floating'
  const isTopDark = navbarBg === 'dark-top'
  
  const dateSelector = <DataDateSelector className={isTopDark ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700' : ''} />
  const search = <Search className={isTopDark ? 'bg-white hover:bg-white/90' : ''} />
  const statusIcon = <DataPipelineStatus className={isTopDark ? 'text-white hover:text-white hover:bg-slate-700' : ''} />
  
  const actions = (
    <>
      <ThemeSwitch className={isTopDark ? 'text-white hover:text-white hover:bg-slate-700' : ''} />
      <ConfigDrawer className={isTopDark ? 'text-white hover:text-white hover:bg-slate-700' : ''} />
      <ProfileDropdown 
        className={isTopDark ? 'text-white hover:text-white hover:bg-slate-700' : ''} 
        isDark={isTopDark}
      />
    </>
  )
  
  if (isNavbarLayout) {
    return (
      <div 
        className="min-h-screen"
        style={isFloating && pageBg ? { backgroundColor: pageBg } : undefined}
      >
        {variant === 'navbar-single' ? (
          <TopNavbar 
            dateSelector={dateSelector}
            search={search}
            statusIcon={statusIcon}
            actions={actions}
          />
        ) : (
          <DualNavbar 
            dateSelector={dateSelector}
            search={search}
            statusIcon={statusIcon}
            actions={actions}
          />
        )}
        <div className="w-full">
          <NavigationProgress />
          <Outlet />
          <Toaster duration={5000} />
          {import.meta.env.MODE === 'development' && (
            <>
              <ReactQueryDevtools buttonPosition='bottom-left' />
              <TanStackRouterDevtools position='bottom-right' />
            </>
          )}
        </div>
      </div>
    )
  }
  
  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <SkipToMain />
      <AppSidebar />
      <SidebarInset 
        className="overflow-x-hidden"
        style={isFloating && pageBg ? { backgroundColor: pageBg } : undefined}
      >
        <NavigationProgress />
        <Outlet />
        <Toaster duration={5000} />
        {import.meta.env.MODE === 'development' && (
          <>
            <ReactQueryDevtools buttonPosition='bottom-left' />
            <TanStackRouterDevtools position='bottom-right' />
          </>
        )}
      </SidebarInset>
    </SidebarProvider>
  )
}

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  component: () => {
    return (
      <DataDateProvider>
        <SearchProvider>
          <LayoutProvider>
            <RootLayout />
          </LayoutProvider>
        </SearchProvider>
      </DataDateProvider>
    )
  },
  notFoundComponent: NotFoundError,
  errorComponent: GeneralError,
})
