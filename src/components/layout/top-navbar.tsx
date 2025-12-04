import { Link } from '@tanstack/react-router'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { useLayout } from '@/context/layout-provider'
import { sidebarData } from './data/sidebar-data'
import { AppLogo } from './app-logo'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

export function TopNavbar({ 
  dateSelector, 
  search, 
  statusIcon,
  actions 
}: { 
  dateSelector?: React.ReactNode
  search?: React.ReactNode
  statusIcon?: React.ReactNode
  actions?: React.ReactNode
}) {
  const { navbarBg } = useLayout()
  const isDark = navbarBg === 'dark-top'

  return (
    <nav
      className={cn(
        'sticky top-0 z-50 flex h-16 w-full items-center gap-4 border-b px-4',
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-background'
      )}
    >
      <AppLogo className={isDark ? 'text-white' : ''} />
      
      <Separator orientation='vertical' className='h-6' />
      
      {dateSelector}
      
      {/* Centered wide search bar */}
      <div className='flex-1 flex justify-center px-4'>
        <div className='w-full max-w-3xl'>
          {search}
        </div>
      </div>

      {/* Right side: page icons first, then status icon, then actions */}
      <div className='flex items-center gap-3'>
        <TooltipProvider delayDuration={0}>
          {sidebarData.navGroups.map((group) =>
            group.items.map((item) => {
              const Icon = item.icon
              if (!Icon) return null
              return (
                <Tooltip key={item.url}>
                  <TooltipTrigger asChild>
                    <Link
                      to={item.url}
                      className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-lg',
                        'transition-colors',
                        isDark 
                          ? 'text-slate-400 hover:text-white hover:bg-slate-700'
                          : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                      )}
                      activeProps={{
                        className: isDark 
                          ? 'bg-slate-700 text-white' 
                          : 'bg-slate-800 text-white',
                      }}
                    >
                      <Icon className='h-5 w-5' />
                      <span className='sr-only'>{item.title}</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side='bottom'>
                    <p>{item.title}</p>
                  </TooltipContent>
                </Tooltip>
              )
            })
          )}
        </TooltipProvider>
        
        <Separator orientation='vertical' className='h-6' />
        
        {statusIcon}

        <Separator orientation='vertical' className='h-6' />
        
        {actions}
      </div>
    </nav>
  )
}
