import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { useLayout } from '@/context/layout-provider'
import { Search } from '@/components/search'
import { DataPipelineStatus } from '@/components/data-pipeline-status'
import { ThemeSwitch } from '@/components/theme-switch'
import { ConfigDrawer } from '@/components/config-drawer'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { BetaUIToggle } from '@/components/beta-ui-toggle'

type HeaderProps = React.HTMLAttributes<HTMLElement> & {
  fixed?: boolean
  ref?: React.Ref<HTMLElement>
}

export function Header({ className, fixed, children, ...props }: HeaderProps) {
  const [offset, setOffset] = useState(0)
  const { variant } = useLayout()
  const isNavbarLayout = variant === 'navbar-single' || variant === 'navbar-dual'

  useEffect(() => {
    const onScroll = () => {
      setOffset(document.body.scrollTop || document.documentElement.scrollTop)
    }

    // Add scroll listener to the body
    document.addEventListener('scroll', onScroll, { passive: true })

    // Clean up the event listener on unmount
    return () => document.removeEventListener('scroll', onScroll)
  }, [])

  // Don't render header in navbar layouts (navbar is in root layout)
  if (isNavbarLayout) {
    return null
  }

  return (
    <header
      className={cn(
        'z-50 h-16',
        fixed && 'header-fixed peer/header sticky top-0 w-[inherit]',
        offset > 10 && fixed ? 'shadow' : 'shadow-none',
        className
      )}
      {...props}
    >
      <div
        className={cn(
          'relative flex h-full items-center gap-3 p-4 sm:gap-4',
          offset > 10 &&
            fixed &&
            'after:bg-background/20 after:absolute after:inset-0 after:-z-10 after:backdrop-blur-lg'
        )}
      >
        <SidebarTrigger variant='outline' className='max-md:scale-125' />
        <Separator orientation='vertical' className='h-6' />
        
        {/* Wide centered search bar */}
        <div className='flex-1 flex justify-center max-w-3xl mx-auto'>
          <Search className='w-full' />
        </div>
        
        {/* Right side icons */}
        <div className='flex items-center gap-2'>
          <BetaUIToggle />
          <DataPipelineStatus />
          <Separator orientation='vertical' className='h-6' />
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
        
        {/* Optional custom children if needed */}
        {children && <div className='hidden'>{children}</div>}
      </div>
    </header>
  )
}
