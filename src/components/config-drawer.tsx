import { Root as Radio, Item } from '@radix-ui/react-radio-group'
import { Settings, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLayout } from '@/context/layout-provider'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

export function ConfigDrawer({ className }: { className?: string }) {
  const { variant, setVariant, navbarBg, setNavbarBg } = useLayout()

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size='icon'
          variant='ghost'
          aria-label='Open theme settings'
          className={cn('rounded-full', className)}
        >
          <Settings aria-hidden='true' />
        </Button>
      </SheetTrigger>
      <SheetContent className='flex flex-col'>
        <SheetHeader className='pb-0 text-start'>
          <SheetTitle>Layout Settings</SheetTitle>
          <SheetDescription>
            Choose your preferred layout and theme options.
          </SheetDescription>
        </SheetHeader>

        <div className='space-y-8 mt-6 px-1'>
          {/* Layout Choice */}
          <div className='space-y-3'>
            <Label className='text-sm font-semibold'>Layout Mode</Label>
            <Radio
              value={variant === 'dual-navbar' || variant === 'navbar-dual' ? 'dual' : 'sidebar'}
              onValueChange={(v) => {
                setVariant(v === 'dual' ? 'dual-navbar' : 'sidebar')
              }}
              className='grid grid-cols-2 gap-4'
            >
              <LayoutOption
                value='sidebar'
                label='Sidebar'
                description='Left navigation'
              />
              <LayoutOption
                value='dual'
                label='Top Bar'
                description='Dual navbar'
              />
            </Radio>
          </div>

          <hr className="border-border" />

          {/* Navbar Theme Choice */}
          <div className='space-y-3'>
            <Label className='text-sm font-semibold'>Top Navbar Theme</Label>
            <Radio
              value={navbarBg === 'dark' ? 'dark' : 'light'}
              onValueChange={(v) => setNavbarBg(v)}
              className='grid grid-cols-2 gap-4'
            >
              <ThemeOption
                value='light'
                label='Light'
                isActive={navbarBg !== 'dark'}
              />
              <ThemeOption
                value='dark'
                label='Dark'
                isActive={navbarBg === 'dark'}
              />
            </Radio>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

function LayoutOption({ value, label, description }: { value: string, label: string, description: string }) {
  return (
    <Item
      value={value}
      className={cn(
        'group relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-muted bg-popover p-4 text-center transition-all hover:bg-accent focus:outline-none data-[state=checked]:border-primary data-[state=checked]:bg-primary/5'
      )}
    >
      <div className='text-sm font-bold'>{label}</div>
      <div className='text-xs text-muted-foreground'>{description}</div>
      <div className='absolute right-2 top-2 opacity-0 group-data-[state=checked]:opacity-100'>
        <Check className='h-4 w-4 text-primary' />
      </div>
    </Item>
  )
}

function ThemeOption({ value, label, isActive }: { value: string, label: string, isActive: boolean }) {
  return (
    <Item
      value={value}
      className={cn(
        'group relative flex h-10 items-center justify-center rounded-lg border-2 border-muted font-medium transition-all hover:bg-accent focus:outline-none data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
        value === 'dark' && !isActive && 'hover:bg-slate-800 hover:text-white',
        value === 'dark' && isActive && 'border-slate-900 bg-slate-900 text-white'
      )}
    >
      {label}
    </Item>
  )
}
