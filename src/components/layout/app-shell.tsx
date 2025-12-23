import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from './app-sidebar'
import { AppHeader } from '@/components/layout/app-header'
import { useLayout } from '@/context/layout-provider'
import { DualNavbar } from './dual-navbar'

interface AppShellProps {
    children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
    const { variant } = useLayout()

    const isDualNavbar = variant === 'dual-navbar' || variant === 'navbar-dual'
    const isSingleNavbar = variant === 'navbar-single'

    if (isDualNavbar || isSingleNavbar) {
        return (
            <div className="flex min-h-screen flex-col bg-background">
                <AppHeader showSidebarTrigger={false} />
                {isDualNavbar && <DualNavbar />}
                <main className="flex-1 p-4 md:p-6">{children}</main>
            </div>
        )
    }

    return (
        <SidebarProvider defaultOpen={true}>
            <div className="flex min-h-screen w-full flex-col">
                <AppHeader showSidebarTrigger={true} />
                <div className="flex flex-1 min-w-0 overflow-x-hidden">
                    <AppSidebar showLogo={false} />
                    <SidebarInset className="min-w-0">
                        <main className="flex-1 p-4 md:p-6 overflow-hidden">{children}</main>
                    </SidebarInset>
                </div>
            </div>
        </SidebarProvider>
    )
}
