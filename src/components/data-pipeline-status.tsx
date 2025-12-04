import { useState } from 'react'
import { Activity, Loader2, AlertCircle, CheckCircle2, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { useDataDate } from '@/context/data-date-provider'

type PipelineStatus = 'waiting' | 'in-progress' | 'fallback' | 'success'

interface Pipeline {
  name: string
  status: PipelineStatus
}

const pipelines: Pipeline[] = [
  { name: 'OTC', status: 'success' },
  { name: 'ALDOP', status: 'success' },
  { name: 'ANVIL', status: 'in-progress' },
  { name: 'GSBL', status: 'waiting' },
  { name: 'SYNCOVA', status: 'waiting' },
  { name: 'Stress', status: 'success' },
  { name: 'Risk Appetite', status: 'waiting' },
]

function getStatusIcon(status: PipelineStatus) {
  switch (status) {
    case 'waiting':
      return <Clock className='h-4 w-4 text-slate-400' />
    case 'in-progress':
      return <Loader2 className='h-4 w-4 text-blue-500 animate-spin' />
    case 'fallback':
      return <AlertCircle className='h-4 w-4 text-amber-500' />
    case 'success':
      return <CheckCircle2 className='h-4 w-4 text-green-500' />
  }
}

function getStatusBadge(status: PipelineStatus) {
  switch (status) {
    case 'waiting':
      return (
        <Badge variant='outline' className='text-xs bg-slate-50'>
          Waiting
        </Badge>
      )
    case 'in-progress':
      return (
        <Badge variant='outline' className='text-xs bg-blue-50 text-blue-700 border-blue-200'>
          In Progress
        </Badge>
      )
    case 'fallback':
      return (
        <Badge variant='outline' className='text-xs bg-amber-50 text-amber-700 border-amber-200'>
          Fallback
        </Badge>
      )
    case 'success':
      return (
        <Badge variant='outline' className='text-xs bg-green-50 text-green-700 border-green-200'>
          Success
        </Badge>
      )
  }
}

function getOverallStatus(pipelines: Pipeline[]): PipelineStatus {
  if (pipelines.some((p) => p.status === 'fallback')) return 'fallback'
  if (pipelines.some((p) => p.status === 'in-progress')) return 'in-progress'
  if (pipelines.every((p) => p.status === 'success')) return 'success'
  return 'waiting'
}

export function DataPipelineStatus({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const { selectedDate } = useDataDate()
  const overallStatus = getOverallStatus(pipelines)

  const getIndicatorColor = () => {
    switch (overallStatus) {
      case 'waiting':
        return 'bg-slate-400'
      case 'in-progress':
        return 'bg-blue-500 animate-pulse'
      case 'fallback':
        return 'bg-amber-500'
      case 'success':
        return 'bg-green-500'
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='ghost'
          size='icon'
          className={cn('relative rounded-full', className)}
          aria-label='Data pipeline status'
        >
          <Activity className='h-5 w-5' />
          <span className={cn('absolute top-1 right-1 h-2 w-2 rounded-full', getIndicatorColor())} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-80' align='end'>
        <div className='space-y-4'>
          <div className='space-y-1'>
            <h4 className='font-semibold text-sm'>Data Pipeline Status</h4>
            <p className='text-xs text-muted-foreground'>
              Data Date: {format(selectedDate, 'MMM dd, yyyy')}
            </p>
          </div>
          <div className='space-y-2'>
            {pipelines.map((pipeline) => (
              <div
                key={pipeline.name}
                className='flex items-center justify-between py-2 px-3 rounded-md hover:bg-muted/50 transition-colors'
              >
                <div className='flex items-center gap-3'>
                  {getStatusIcon(pipeline.status)}
                  <span className='text-sm font-medium'>{pipeline.name}</span>
                </div>
                {getStatusBadge(pipeline.status)}
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
