import { SearchIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useSearch } from '@/context/search-provider'
import { useLayout } from '@/context/layout-provider'
import { Button } from './ui/button'

type SearchProps = {
  className?: string
  type?: React.HTMLInputTypeAttribute
  placeholder?: string
}

export function Search({
  className = '',
  placeholder = 'Search',
}: SearchProps) {
  const { setOpen } = useSearch()
  const { navbarBg } = useLayout()
  const isDark = navbarBg === 'dark'

  return (
    <Button
      variant='outline'
      className={cn(
        'group relative h-8 w-full flex-1 justify-start rounded-md text-sm font-medium shadow-none transition-all sm:pe-12 md:flex-none',
        isDark
          ? 'bg-slate-50 border-white/20 text-slate-950 hover:bg-white active:scale-[0.98]'
          : 'bg-muted/25 text-muted-foreground hover:bg-accent',
        className
      )}
      onClick={() => setOpen(true)}
    >
      <SearchIcon
        aria-hidden='true'
        className={cn(
          'absolute start-1.5 top-1/2 -translate-y-1/2 transition-colors',
          isDark ? 'text-slate-500' : 'text-muted-foreground'
        )}
        size={16}
      />
      <span className='ms-4'>{placeholder}</span>
      <kbd className={cn(
        'pointer-events-none absolute end-[0.3rem] top-[0.3rem] hidden h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium opacity-100 select-none sm:flex transition-colors',
        isDark
          ? 'bg-slate-200 text-slate-600 border-slate-300'
          : 'bg-muted group-hover:bg-accent'
      )}>
        <span className='text-xs'>⌘</span>K
      </kbd>
    </Button>
  )
}
