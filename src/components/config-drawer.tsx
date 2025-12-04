import { type SVGProps } from 'react'
import { Root as Radio, Item } from '@radix-ui/react-radio-group'
import { CircleCheck, RotateCcw, Settings } from 'lucide-react'
import { IconLayoutCompact } from '@/assets/custom/icon-layout-compact'
import { IconLayoutDefault } from '@/assets/custom/icon-layout-default'
import { IconSidebarFloating } from '@/assets/custom/icon-sidebar-floating'
import { IconSidebarInset } from '@/assets/custom/icon-sidebar-inset'
import { IconSidebarSidebar } from '@/assets/custom/icon-sidebar-sidebar'
import { IconNavbarSingle } from '@/assets/custom/icon-navbar-single'
import { IconNavbarDual } from '@/assets/custom/icon-navbar-dual'
import { IconNoSidebar } from '@/assets/custom/icon-no-sidebar'
import { IconThemeDark } from '@/assets/custom/icon-theme-dark'
import { IconThemeLight } from '@/assets/custom/icon-theme-light'
import { IconThemeSystem } from '@/assets/custom/icon-theme-system'
import { cn } from '@/lib/utils'
import { type Collapsible, useLayout } from '@/context/layout-provider'
import { useTheme } from '@/context/theme-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

// Safe wrapper for useSidebar that returns defaults when not in SidebarProvider
function useSidebarSafe() {
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { useSidebar } = require('./ui/sidebar')
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return useSidebar()
  } catch {
    return {
      open: true,
      setOpen: () => {},
      toggleSidebar: () => {},
      state: 'expanded' as const,
      openMobile: false,
      setOpenMobile: () => {},
      isMobile: false,
    }
  }
}

export function ConfigDrawer({ className }: { className?: string }) {
  const { variant } = useLayout()
  const sidebarContext = useSidebarSafe()
  const { resetTheme } = useTheme()
  const { resetLayout } = useLayout()
  
  const isNavbarLayout = variant === 'navbar-single' || variant === 'navbar-dual'

  const handleReset = () => {
    if (!isNavbarLayout) {
      sidebarContext.setOpen(true)
    }
    resetTheme()
    resetLayout()
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size='icon'
          variant='ghost'
          aria-label='Open theme settings'
          aria-describedby='config-drawer-description'
          className={cn('rounded-full', className)}
        >
          <Settings aria-hidden='true' />
        </Button>
      </SheetTrigger>
      <SheetContent className='flex flex-col'>
        <SheetHeader className='pb-0 text-start'>
          <SheetTitle>Theme Settings</SheetTitle>
          <SheetDescription id='config-drawer-description'>
            Adjust the appearance and layout to suit your preferences.
          </SheetDescription>
        </SheetHeader>
        <div className='space-y-6 overflow-y-auto px-4'>
          <ThemeConfig />
          <SidebarConfig />
          <LayoutConfig />
          <ColorConfig />
        </div>
        <SheetFooter className='gap-2'>
          <Button
            variant='destructive'
            onClick={handleReset}
            aria-label='Reset all settings to default values'
          >
            Reset
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function SectionTitle({
  title,
  showReset = false,
  onReset,
  className,
}: {
  title: string
  showReset?: boolean
  onReset?: () => void
  className?: string
}) {
  return (
    <div
      className={cn(
        'text-muted-foreground mb-2 flex items-center gap-2 text-sm font-semibold',
        className
      )}
    >
      {title}
      {showReset && onReset && (
        <Button
          size='icon'
          variant='secondary'
          className='size-4 rounded-full'
          onClick={onReset}
        >
          <RotateCcw className='size-3' />
        </Button>
      )}
    </div>
  )
}

function RadioGroupItem({
  item,
  isTheme = false,
}: {
  item: {
    value: string
    label: string
    icon: (props: SVGProps<SVGSVGElement>) => React.ReactElement
  }
  isTheme?: boolean
}) {
  return (
    <Item
      value={item.value}
      className={cn('group outline-none', 'transition duration-200 ease-in')}
      aria-label={`Select ${item.label.toLowerCase()}`}
      aria-describedby={`${item.value}-description`}
    >
      <div
        className={cn(
          'ring-border relative rounded-[6px] ring-[1px]',
          'group-data-[state=checked]:ring-primary group-data-[state=checked]:shadow-2xl',
          'group-focus-visible:ring-2'
        )}
        role='img'
        aria-hidden='false'
        aria-label={`${item.label} option preview`}
      >
        <CircleCheck
          className={cn(
            'fill-primary size-6 stroke-white',
            'group-data-[state=unchecked]:hidden',
            'absolute top-0 right-0 translate-x-1/2 -translate-y-1/2'
          )}
          aria-hidden='true'
        />
        <item.icon
          className={cn(
            !isTheme &&
              'stroke-primary fill-primary group-data-[state=unchecked]:stroke-muted-foreground group-data-[state=unchecked]:fill-muted-foreground'
          )}
          aria-hidden='true'
        />
      </div>
      <div
        className='mt-1 text-xs'
        id={`${item.value}-description`}
        aria-live='polite'
      >
        {item.label}
      </div>
    </Item>
  )
}

function ThemeConfig() {
  const { defaultTheme, theme, setTheme } = useTheme()
  return (
    <div>
      <SectionTitle
        title='Theme'
        showReset={theme !== defaultTheme}
        onReset={() => setTheme(defaultTheme)}
      />
      <Radio
        value={theme}
        onValueChange={setTheme}
        className='grid w-full max-w-md grid-cols-3 gap-4'
        aria-label='Select theme preference'
        aria-describedby='theme-description'
      >
        {[
          {
            value: 'system',
            label: 'System',
            icon: IconThemeSystem,
          },
          {
            value: 'light',
            label: 'Light',
            icon: IconThemeLight,
          },
          {
            value: 'dark',
            label: 'Dark',
            icon: IconThemeDark,
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} isTheme />
        ))}
      </Radio>
      <div id='theme-description' className='sr-only'>
        Choose between system preference, light mode, or dark mode
      </div>
    </div>
  )
}
function SidebarConfig() {
  const { defaultVariant, variant, setVariant } = useLayout()
  const isNavbarLayout = variant === 'navbar-single' || variant === 'navbar-dual'
  const hasSidebar = !isNavbarLayout
  
  return (
    <div className='max-md:hidden'>
      <SectionTitle
        title='Sidebar / Navbar Style'
        showReset={defaultVariant !== variant}
        onReset={() => setVariant(defaultVariant)}
      />
      
      {/* Main choice: Sidebar or No Sidebar */}
      <Radio
        value={hasSidebar ? variant : 'no-sidebar'}
        onValueChange={(v) => {
          if (v === 'no-sidebar') {
            setVariant('navbar-single')
          } else {
            setVariant(v as any)
          }
        }}
        className='grid w-full max-w-md grid-cols-4 gap-4'
        aria-label='Select sidebar presence'
      >
        {[
          {
            value: 'inset',
            label: 'Inset',
            icon: IconSidebarInset,
          },
          {
            value: 'floating',
            label: 'Floating',
            icon: IconSidebarFloating,
          },
          {
            value: 'sidebar',
            label: 'Sidebar',
            icon: IconSidebarSidebar,
          },
          {
            value: 'no-sidebar',
            label: 'No Sidebar',
            icon: IconNoSidebar,
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} />
        ))}
      </Radio>
      
      {/* If No Sidebar selected, show navbar options */}
      {isNavbarLayout && (
        <>
          <div className='mt-4 text-sm font-medium text-muted-foreground'>
            Navbar Type
          </div>
          <Radio
            value={variant}
            onValueChange={setVariant}
            className='mt-2 grid w-full max-w-md grid-cols-2 gap-4'
            aria-label='Select navbar type'
          >
            {[
              {
                value: 'navbar-single',
                label: 'Single',
                icon: IconNavbarSingle,
              },
              {
                value: 'navbar-dual',
                label: 'Dual',
                icon: IconNavbarDual,
              },
            ].map((item) => (
              <RadioGroupItem key={item.value} item={item} />
            ))}
          </Radio>
        </>
      )}
    </div>
  )
}

function LayoutConfig() {
  const sidebarContext = useSidebarSafe()
  const { variant, defaultCollapsible, collapsible, setCollapsible } = useLayout()

  const isNavbarLayout = variant === 'navbar-single' || variant === 'navbar-dual'
  
  // Don't show layout config for navbar layouts
  if (isNavbarLayout) {
    return null
  }

  const radioState = sidebarContext.open ? 'default' : collapsible

  return (
    <div className='max-md:hidden'>
      <SectionTitle
        title='Layout'
        showReset={radioState !== 'default'}
        onReset={() => {
          sidebarContext.setOpen(true)
          setCollapsible(defaultCollapsible)
        }}
      />
      <Radio
        value={radioState}
        onValueChange={(v) => {
          if (v === 'default') {
            sidebarContext.setOpen(true)
            return
          }
          sidebarContext.setOpen(false)
          setCollapsible(v as Collapsible)
        }}
        className='grid w-full max-w-md grid-cols-2 gap-4'
        aria-label='Select layout style'
        aria-describedby='layout-description'
      >
        {[
          {
            value: 'default',
            label: 'Default',
            icon: IconLayoutDefault,
          },
          {
            value: 'icon',
            label: 'Compact',
            icon: IconLayoutCompact,
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} />
        ))}
      </Radio>
      <div id='layout-description' className='sr-only'>
        Choose between default expanded or compact icon-only mode
      </div>
    </div>
  )
}

function ColorConfig() {
  const { variant, sidebarBg, setSidebarBg, navbarBg, setNavbarBg, pageBg, setPageBg } = useLayout()
  
  const isNavbarLayout = variant === 'navbar-single' || variant === 'navbar-dual'
  const isSingleNavbar = variant === 'navbar-single'
  const isFloating = variant === 'floating'
  
  return (
    <div className='max-md:hidden'>
      <SectionTitle title='Colors' />
      <div className='space-y-3'>
        {isNavbarLayout && (
          <div>
            <Label className='text-sm mb-2 block'>Navbar Theme</Label>
            <Radio
              value={navbarBg || 'light'}
              onValueChange={(v) => setNavbarBg(v)}
              className={cn(
                'grid w-full max-w-md gap-4',
                isSingleNavbar ? 'grid-cols-2' : 'grid-cols-3'
              )}
            >
              <Item value='light' className='group outline-none'>
                <div className='border rounded-md p-3 text-center hover:border-primary cursor-pointer transition-all group-data-[state=checked]:bg-slate-900 group-data-[state=checked]:text-white group-data-[state=checked]:border-slate-900'>
                  <div className='text-sm font-medium'>Light</div>
                </div>
              </Item>
              {!isSingleNavbar && (
                <Item value='dark-second' className='group outline-none'>
                  <div className='border rounded-md p-3 text-center hover:border-primary cursor-pointer transition-all group-data-[state=checked]:bg-slate-900 group-data-[state=checked]:text-white group-data-[state=checked]:border-slate-900'>
                    <div className='text-sm font-medium'>Dark 2nd</div>
                  </div>
                </Item>
              )}
              <Item value='dark-top' className='group outline-none'>
                <div className='border rounded-md p-3 text-center hover:border-primary cursor-pointer transition-all group-data-[state=checked]:bg-slate-900 group-data-[state=checked]:text-white group-data-[state=checked]:border-slate-900'>
                  <div className='text-sm font-medium'>Dark Top</div>
                </div>
              </Item>
            </Radio>
          </div>
        )}
        
        {!isNavbarLayout && (
          <div className='flex items-center gap-3'>
            <Label htmlFor='sidebar-bg' className='text-sm min-w-[100px]'>
              Sidebar BG
            </Label>
            <div className='flex gap-2 flex-1'>
              <Input
                id='sidebar-bg'
                type='color'
                value={sidebarBg || '#ffffff'}
                onChange={(e) => setSidebarBg(e.target.value)}
                className='h-8 w-16 cursor-pointer'
              />
              <Input
                type='text'
                value={sidebarBg}
                onChange={(e) => setSidebarBg(e.target.value)}
                placeholder='#ffffff'
                className='h-8 flex-1 font-mono text-xs'
              />
              {sidebarBg && (
                <Button
                  size='sm'
                  variant='ghost'
                  onClick={() => setSidebarBg('')}
                  className='h-8 px-2'
                >
                  Clear
                </Button>
              )}
            </div>
          </div>
        )}
        
        {isFloating && (
          <div className='flex items-center gap-3'>
            <Label htmlFor='page-bg' className='text-sm min-w-[100px]'>
              Page BG
            </Label>
            <div className='flex gap-2 flex-1'>
              <Input
                id='page-bg'
                type='color'
                value={pageBg || '#f9fafb'}
                onChange={(e) => setPageBg(e.target.value)}
                className='h-8 w-16 cursor-pointer'
              />
              <Input
                type='text'
                value={pageBg}
                onChange={(e) => setPageBg(e.target.value)}
                placeholder='#f9fafb'
                className='h-8 flex-1 font-mono text-xs'
              />
              {pageBg && (
                <Button
                  size='sm'
                  variant='ghost'
                  onClick={() => setPageBg('')}
                  className='h-8 px-2'
                >
                  Clear
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}


