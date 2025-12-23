import { useState } from 'react'
import { Calendar, Check } from 'lucide-react'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useDataDate } from '@/context/data-date-provider'

export function DataDateSelector({ className }: { className?: string }) {
  const { selectedDate, setSelectedDate, availableDates } = useDataDate()
  const [open, setOpen] = useState(false)

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
    setOpen(false)
    // This will trigger a re-render across the app with the new date
    console.log('Selected data date:', format(date, 'yyyy-MM-dd'))
  }

  const isSelected = (date: Date) => {
    return format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant='outline'
          className={cn(
            'justify-start text-left font-normal h-10 gap-3 px-3 transition-all hover:bg-muted/50 overflow-hidden',
            className
          )}
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/5 text-primary">
            <Calendar className='h-4 w-4' />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[9px] font-black uppercase tracking-[0.15em] text-muted-foreground/70">EOD Date</span>
            <span className='text-[13px] font-bold tabular-nums'>{format(selectedDate, 'MMM dd, yyyy')}</span>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-56'>
        <DropdownMenuLabel className='text-xs font-semibold text-muted-foreground'>
          Recent Business Days
        </DropdownMenuLabel>
        {availableDates.recentBusinessDays.map((date) => (
          <DropdownMenuItem
            key={date.toISOString()}
            onClick={() => handleDateSelect(date)}
            className='cursor-pointer'
          >
            <div className='flex items-center justify-between w-full'>
              <span className='text-sm'>{format(date, 'MMM dd, yyyy')}</span>
              {isSelected(date) && <Check className='h-4 w-4 text-primary' />}
            </div>
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        <DropdownMenuLabel className='text-xs font-semibold text-muted-foreground'>
          Month Ends
        </DropdownMenuLabel>
        {availableDates.monthEnds.map((date) => (
          <DropdownMenuItem
            key={date.toISOString()}
            onClick={() => handleDateSelect(date)}
            className='cursor-pointer'
          >
            <div className='flex items-center justify-between w-full'>
              <span className='text-sm'>{format(date, 'MMM dd, yyyy')}</span>
              {isSelected(date) && <Check className='h-4 w-4 text-primary' />}
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
