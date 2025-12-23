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
import { useQuery } from '@tanstack/react-query'

type PipelineStatus = 'waiting' | 'in-progress' | 'fallback' | 'success'

interface Pipeline {
  name: string
  status: PipelineStatus
}

// Simulated API call - In production, this would be:
// const { data } = await axios.get('/api/v1/pipeline/status', { params: { date } })
async function fetchPipelineStatus(date: Date): Promise<Pipeline[]> {
  console.log('Fetching status for date:', format(date, 'yyyy-MM-dd'))
  await new Promise(resolve => setTimeout(resolve, 800)) // Simulation

  return [
    { name: 'OTC', status: 'success' },
    { name: 'ALDOP', status: 'success' },
    { name: 'ANVIL', status: 'in-progress' },
    { name: 'GSBL', status: 'waiting' },
    { name: 'SYNCOVA', status: 'waiting' },
    { name: 'Stress', status: 'success' },
    { name: 'Risk Appetite', status: 'waiting' },
  ]
}

function getStatusIcon(status: PipelineStatus) {
  switch (status) {
    case 'waiting':
      return <Clock className='h-4 w-4 text-slate-400' />
    case 'in-progress':
      return <Loader2 className='h-4 w-4 text-blue-500 animate-spin' />
    case 'fallback':
      return <AlertCircle className='h-4 w-4 text-red-500' />
    case 'success':
      return <CheckCircle2 className='h-4 w-4 text-green-500' />
  }
}

function getStatusBadge(status: PipelineStatus) {
  switch (status) {
    case 'waiting':
      return <Badge variant='outline' className='text-[10px] bg-slate-50/50'>Waiting</Badge>
    case 'in-progress':
      return <Badge variant='outline' className='text-[10px] bg-blue-50/50 text-blue-700 border-blue-200'>In Progress</Badge>
    case 'fallback':
      return <Badge variant='outline' className='text-[10px] bg-red-50/50 text-red-700 border-red-200'>Fallback</Badge>
    case 'success':
      return <Badge variant='outline' className='text-[10px] bg-green-50/50 text-green-700 border-green-200'>Success</Badge>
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

  const { data: pipelines = [], isLoading, isFetching } = useQuery({
    queryKey: ['pipeline-status', format(selectedDate, 'yyyy-MM-dd')],
    queryFn: () => fetchPipelineStatus(selectedDate),
    refetchInterval: 30000, // Auto-refresh every 30s
  })

  const getIndicatorColor = (status: PipelineStatus) => {
    switch (status) {
      case 'waiting':
        return 'bg-orange-500/40 border-orange-500/20'
      case 'in-progress':
        return 'bg-blue-500 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.5)]'
      case 'fallback':
        return 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]'
      case 'success':
        return 'bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.3)]'
    }
  }

  const overallStatus = getOverallStatus(pipelines)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {/* NEW VERSION: Status Beads for all 7 processes */}
        <Button
          variant='ghost'
          className={cn(
            'relative h-10 px-3 gap-3 rounded-xl hover:bg-muted/50 transition-all border border-transparent hover:border-muted',
            (isLoading || isFetching) && "opacity-80",
            className
          )}
          aria-label='Data pipeline status'
        >
          <div className="flex items-center gap-2">
            <Activity className={cn('h-4 w-4', (overallStatus === 'success' && !isLoading) ? 'text-green-500' : 'text-muted-foreground')} />

            <div className="flex items-center gap-1.5 px-2 py-1 bg-muted/30 rounded-full border border-muted/50 min-w-[80px] justify-center">
              {isLoading ? (
                <div className="flex gap-1">
                  {[...Array(7)].map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-muted-foreground/20 animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                  ))}
                </div>
              ) : (
                pipelines.map((p, i) => (
                  <div key={i} className={cn("w-1.5 h-1.5 rounded-full transition-all duration-500", getIndicatorColor(p.status))} />
                ))
              )}
            </div>
          </div>

          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 hidden xl:block">
            Systems
          </span>
        </Button>

        {/* LEGACY VERSION: Simple single dot on icon (Commented out)
        <Button
          variant='ghost'
          size='icon'
          className={cn('relative rounded-full', className)}
          aria-label='Data pipeline status'
        >
          <Activity className='h-5 w-5' />
          <span className={cn('absolute top-1 right-1 h-2 w-2 rounded-full', getIndicatorColor(overallStatus))} />
        </Button>
        */}
      </PopoverTrigger>
      <PopoverContent className='w-80 p-0 overflow-hidden border-muted/60 shadow-xl' align='end'>
        <div className='p-4 bg-muted/30 border-b flex items-center justify-between'>
          <div className='space-y-0.5'>
            <h4 className='font-bold text-xs uppercase tracking-widest'>Data Health</h4>
            <p className='text-[10px] text-muted-foreground font-medium'>
              EOD {format(selectedDate, 'MMM dd, yyyy')}
            </p>
          </div>
          {isFetching && <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />}
        </div>

        <div className='p-2 space-y-1 bg-card'>
          {pipelines.map((pipeline) => (
            <div
              key={pipeline.name}
              className='flex items-center justify-between py-2 px-3 rounded-lg hover:bg-muted/40 transition-colors group'
            >
              <div className='flex items-center gap-3'>
                {getStatusIcon(pipeline.status)}
                <span className='text-xs font-bold tracking-tight group-hover:text-primary transition-colors'>{pipeline.name}</span>
              </div>
              {getStatusBadge(pipeline.status)}
            </div>
          ))}
        </div>

        <div className="p-3 bg-muted/10 border-t flex justify-center">
          <Button variant="ghost" className="w-full h-8 text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary">
            Full System Map
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
