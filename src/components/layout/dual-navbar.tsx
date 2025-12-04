import { Link } from '@tanstack/react-router'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { useLayout } from '@/context/layout-provider'
import { sidebarData } from './data/sidebar-data'
import { AppLogo } from './app-logo'

export function DualNavbar({ 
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
  const isTopDark = navbarBg === 'dark-top'
  const isSecondDark = navbarBg === 'dark-second'

  return (
    <div className='sticky top-0 z-50 w-full'>
      {/* Top navbar with logo, date selector, search, status icon, and actions */}
      <nav
        className={cn(
          'flex h-14 w-full items-center gap-4 border-b px-4',
          isTopDark ? 'bg-slate-900 border-slate-800' : 'bg-background'
        )}
      >
        <AppLogo className={isTopDark ? 'text-white' : ''} />
        
        <Separator orientation='vertical' className='h-6' />
        
        {dateSelector}
        
        {/* Centered wide search bar */}
        <div className='flex-1 flex justify-center px-4'>
          <div className='w-full max-w-3xl'>
            {search}
          </div>
        </div>

        {/* Right side: status icon and actions */}
        <div className='flex items-center gap-3'>
          {statusIcon}
          <Separator orientation='vertical' className='h-6' />
          {actions}
        </div>
      </nav>

      {/* Second navbar with navigation items */}
      <nav
        className={cn(
          'flex h-12 w-full items-center justify-center border-b px-4',
          isSecondDark ? 'bg-slate-900 border-slate-800' : 'bg-muted/40'
        )}
      >
        <div className='flex items-center gap-3'>
          {sidebarData.navGroups.map((group, groupIndex) => (
            <div key={group.title} className='flex items-center gap-3'>
              {groupIndex > 0 && (
                <Separator orientation='vertical' className='h-6' />
              )}
              {group.items.map((item) => {
                const Icon = item.icon
                if (!Icon) return null
                return (
                  <Link
                    key={item.url}
                    to={item.url}
                    className={cn(
                      'flex items-center gap-2 h-9 px-3 rounded-md',
                      'transition-colors',
                      isSecondDark
                        ? 'text-slate-400 hover:text-white hover:bg-slate-700'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                    )}
                    activeProps={{
                      className: isSecondDark
                        ? 'bg-slate-700 text-white'
                        : 'bg-slate-800 text-white',
                    }}
                  >
                    <Icon className='h-5 w-5' />
                    <span className='text-sm font-medium whitespace-nowrap'>{item.title}</span>
                  </Link>
                )
              })}
            </div>
          ))}
        </div>
      </nav>
    </div>
  )
}
