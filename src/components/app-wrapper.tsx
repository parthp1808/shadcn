import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from '@/context/theme-provider'
import { LayoutProvider } from '@/context/layout-provider'
import { SearchProvider } from '@/context/search-provider'
import { DataDateProvider } from '@/context/data-date-provider'
import { Toaster } from '@/components/ui/sonner'
import { AppShell } from '@/components/layout/app-shell'
import '@/styles/index.css'

const queryClient = new QueryClient()

interface AppWrapperProps {
    children: React.ReactNode
}

export function AppWrapper({ children }: AppWrapperProps) {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider>
                <DataDateProvider>
                    <SearchProvider>
                        <LayoutProvider>
                            <AppShell>
                                {children}
                                <Toaster duration={5000} />
                            </AppShell>
                        </LayoutProvider>
                    </SearchProvider>
                </DataDateProvider>
            </ThemeProvider>
        </QueryClientProvider>
    )
}
