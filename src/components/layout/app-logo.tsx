import { Link } from '@tanstack/react-router'
import { cn } from '@/lib/utils'

export function AppLogo({ className }: { className?: string }) {
  return (
    <Link
      to='/'
      className={cn('flex items-center gap-2 text-2xl font-bold leading-tight', className)}
    >
      <img 
        src="https://www.vhv.rs/dpng/d/297-2973955_scotiabank-logo-hd-png-download.png" 
        alt="AlgoX Logo" 
        className="h-8 w-8" 
      />
      <span className='truncate'>AlgoX</span>
    </Link>
  )
}
