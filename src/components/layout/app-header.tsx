import { SidebarTrigger } from '@/components/ui/sidebar'
import { AppLogo } from './app-logo'
import { Search } from '@/components/search'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ConfigDrawer } from '@/components/config-drawer'
import { cn } from '@/lib/utils'
import { DataDateSelector } from '@/components/data-date-selector'
import { DataPipelineStatus } from '@/components/data-pipeline-status'
import { BetaUIToggle } from '@/components/beta-ui-toggle'
import { useLayout } from '@/context/layout-provider'

interface AppHeaderProps {
    showSidebarTrigger?: boolean
    className?: string
}

export function AppHeader({ showSidebarTrigger = true, className }: AppHeaderProps) {
    const { navbarBg } = useLayout()
    const isDark = navbarBg === 'dark'

    return (
        <header className={cn(
            "sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b px-4 shadow-sm transition-all duration-200",
            isDark
                ? "bg-slate-900 border-slate-800 text-white"
                : "bg-background text-foreground border-border",
            className
        )}>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <AppLogo className={isDark ? "text-white" : ""} />
                    {showSidebarTrigger && (
                        <SidebarTrigger variant="ghost" className="h-9 w-9" />
                    )}
                </div>

                <div className={cn("hidden lg:block h-8 w-[1px] mx-1", isDark ? "bg-slate-700" : "bg-border/60")} />

                <DataDateSelector className={cn(
                    "border-none bg-transparent hover:bg-muted/50",
                    isDark ? "text-slate-200 hover:text-white" : ""
                )} />
            </div>

            <div className="flex flex-1 items-center justify-center px-4 max-w-xl">
                <Search className="w-full" />
            </div>

            <div className="flex items-center gap-2">
                <DataPipelineStatus className={isDark ? "text-slate-300 hover:text-white" : ""} />

                <div className={cn("h-4 w-[1px] mx-2", isDark ? "bg-slate-700" : "bg-border")} />

                <BetaUIToggle />
                <ConfigDrawer />
                <ProfileDropdown isDark={isDark} />
            </div>
        </header>
    )
}
