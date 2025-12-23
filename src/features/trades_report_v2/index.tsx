import { useState, useMemo } from 'react'
import { Main } from '@/components/layout/main'
import { Button } from '@/components/ui/button'
import { Download, RefreshCcw, ShieldAlert, BarChart4, Save, Layers } from 'lucide-react'
import { type SortingState, type PaginationState } from '@tanstack/react-table'
import { useTrades } from './api'
import { DataTableV2 } from './components/data-table'
import { tradesColumns } from '../trades_report/components/trades-columns'
import { TableFilterList } from '../trades_report/components/table-filter-list'
import { type TableFilter } from '../trades_report/data/schema'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'

const PRESET_VIEWS = [
    {
        id: 'all',
        label: 'Global View',
        icon: Layers,
        filters: []
    },
    {
        id: 'orphanage',
        label: 'Orphanage OTC',
        icon: ShieldAlert,
        filters: [
            { id: 'Counterparty', value: 'Orphanage', operator: 'eq', variant: 'text' }
        ] as TableFilter[]
    },
    {
        id: 'high-value',
        label: 'High MtM Exposure',
        icon: BarChart4,
        filters: [
            { id: 'MtM', value: 1000000, operator: 'gt', variant: 'number' }
        ] as TableFilter[]
    }
]

export function TradesReportV2() {
    const [activeViewId, setActiveViewId] = useState('all')
    const [filters, setFilters] = useState<TableFilter[]>([])
    const [sorting, setSorting] = useState<SortingState>([{ id: 'Trade ID', desc: false }])
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 10,
    })

    // Detect if current filters match the active preset
    const isModified = useMemo(() => {
        const activePreset = PRESET_VIEWS.find(v => v.id === activeViewId)
        if (!activePreset) return false

        // Simple stringify comparison for demo purposes
        return JSON.stringify(filters) !== JSON.stringify(activePreset.filters)
    }, [filters, activeViewId])

    const handleViewChange = (viewId: string) => {
        const preset = PRESET_VIEWS.find(v => v.id === viewId)
        if (preset) {
            setActiveViewId(viewId)
            setFilters(preset.filters)
            setPagination(prev => ({ ...prev, pageIndex: 0 }))
        }
    }

    const { data, isLoading, isFetching, refetch } = useTrades({
        pageIndex: pagination.pageIndex,
        pageSize: pagination.pageSize,
        sorting,
        filters,
    })

    const availableColumns = [
        { id: 'Trade ID', label: 'Trade ID' },
        { id: 'Counterparty', label: 'Counterparty' },
        { id: 'Product', label: 'Product' },
        { id: 'MtM', label: 'MtM' },
        { id: 'Own Entity', label: 'Own Entity' },
        { id: 'Currency Received', label: 'CCY' },
    ]

    return (
        <Main className='flex flex-1 flex-col gap-4 min-w-0'>
            {/* Premium Header */}
            <div className='flex items-center justify-between'>
                <div>
                    <h1 className='text-3xl font-black tracking-tighter text-foreground'>Trades Report <span className="text-primary/20 select-none">V2</span></h1>
                    <div className='flex items-center gap-2 mt-1'>
                        <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest bg-primary/5 text-primary border-primary/20 h-5">
                            Standard API
                        </Badge>
                        <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest opacity-60">
                            Performance Optimized
                        </span>
                    </div>
                </div>
                <div className='flex items-center gap-2'>
                    <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isFetching} className="h-9 px-4 font-bold border-2">
                        <RefreshCcw className={isFetching ? "animate-spin mr-2 h-4 w-4 text-primary" : "mr-2 h-4 w-4 text-primary"} />
                        Refresh
                    </Button>
                    <Button size="sm" className="h-9 px-4 font-bold shadow-md shadow-primary/20">
                        <Download className="mr-2 h-4 w-4" />
                        Export Data
                    </Button>
                </div>
            </div>

            {/* View Tabs - Simple Flat Style */}
            <div className="flex items-center justify-between pb-2 select-none overflow-x-auto no-scrollbar gap-8">
                <div className="flex items-center gap-4">
                    <Tabs value={activeViewId} onValueChange={handleViewChange} className="w-auto">
                        <TabsList className="bg-muted/60 h-10 p-1 gap-1 rounded-lg">
                            {PRESET_VIEWS.map((view) => (
                                <TabsTrigger
                                    key={view.id}
                                    value={view.id}
                                    className="px-5 h-full rounded-md font-bold text-[11px] uppercase tracking-wider transition-none
                                               data-[state=active]:bg-background data-[state=active]:text-primary
                                               hover:text-foreground text-muted-foreground/80 relative"
                                >
                                    <div className="flex items-center gap-2">
                                        <view.icon className={`w-3.5 h-3.5 ${activeViewId === view.id ? 'text-primary' : ''}`} />
                                        <span>{view.label}</span>
                                        {activeViewId === view.id && isModified && (
                                            <div className="flex h-1.5 w-1.5 rounded-full bg-orange-500 ml-1" />
                                        )}
                                    </div>
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>

                    {isModified && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-9 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5 rounded-full px-5 border border-primary/20 bg-primary/[0.02] animate-in fade-in zoom-in-95 duration-300"
                        >
                            <Save className="w-3.5 h-3.5 mr-2" />
                            Update View
                        </Button>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    <div className="hidden md:flex text-[9px] font-black uppercase tracking-[0.25em] text-muted-foreground/40 bg-muted/10 px-4 py-2 rounded-xl border border-muted/30 items-center gap-2.5 whitespace-nowrap">
                        <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]" />
                        {data?.total ?? 0} Global Records
                    </div>
                </div>
            </div>

            {/* Filter Panel */}
            <div className="bg-card rounded-2xl border border-muted/60 shadow-sm p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <TableFilterList
                            filters={filters}
                            onFiltersChange={setFilters}
                            availableColumns={availableColumns}
                        />
                    </div>
                </div>
            </div>

            {/* Data Table */}
            <div className="flex-1 min-h-0 bg-card rounded-2xl border border-muted/60 shadow-xl shadow-black/5 overflow-hidden">
                <DataTableV2
                    columns={tradesColumns}
                    data={data?.data ?? []}
                    rowCount={data?.total ?? 0}
                    loading={isLoading}
                    pagination={pagination}
                    onPaginationChange={setPagination}
                    sorting={sorting}
                    onSortingChange={setSorting}
                />
            </div>
        </Main>
    )
}
