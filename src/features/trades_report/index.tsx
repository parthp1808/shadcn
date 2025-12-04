import { useState } from 'react'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { TradesTable } from './components/trades-table'
import { TableFilterList } from './components/table-filter-list'
import { type TableFilter } from './data/schema'

/**
 * API Integration Guide for Server-Side Filtering:
 * 
 * 1. The filters state is already set up and ready to be sent to your backend
 * 2. Filters are stored as an array of TableFilter objects with structure:
 *    { id: string, value: string | string[], operator: string, variant: string }
 * 
 * 3. To integrate with your API:
 *    - Pass the filters array to TradesTable component (already done)
 *    - In trades-table.tsx, modify fetchData() to call your API endpoint
 *    - Send filters, pagination, and sorting as query parameters
 *    - Backend should parse these filters and apply them in your database query
 * 
 * 4. Example API request structure:
 *    GET /api/trades?page=0&pageSize=12&filters=[{"id":"Own Entity","operator":"eq","value":"Entity A"}]
 * 
 * 5. Backend filter parsing example (pseudo-code):
 *    filters.forEach(filter => {
 *      switch(filter.operator) {
 *        case 'eq': query.where(filter.id, '=', filter.value)
 *        case 'contains': query.where(filter.id, 'LIKE', `%${filter.value}%`)
 *        case 'isBetween': query.whereBetween(filter.id, filter.value) // value is [min, max]
 *        // ... handle other operators
 *      }
 *    })
 * 
 * See trades-table.tsx for detailed implementation comments.
 */

export function TradesReport() {
  const [filters, setFilters] = useState<TableFilter[]>([])

  const availableColumns = [
    { id: 'Trade ID', label: 'Trade ID' },
    { id: 'Counterparty ID', label: 'Counterparty ID' },
    { id: 'Counterparty', label: 'Counterparty' },
    { id: 'Own Entity', label: 'Own Entity' },
    { id: 'Product', label: 'Product' },
    { id: 'Start Date', label: 'Start Date' },
    { id: 'Maturity Date', label: 'Maturity Date' },
    { id: 'Notional Received', label: 'Notional Received' },
    { id: 'Currency Received', label: 'Currency Received' },
    { id: 'Notional Paid', label: 'Notional Paid' },
    { id: 'Currency Paid', label: 'Currency Paid' },
    { id: 'MtM', label: 'MtM' },
  ]

  const handleDownload = () => {
    // Convert filters to query params for CSV download
    const params = new URLSearchParams()
    if (filters.length > 0) {
      params.append('filters', JSON.stringify(filters))
    }
    const url = `${process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000'}/api/csv_trade_report/?${params}`
    window.open(url, '_blank')
  }

  return (
    <>
      <Header fixed />

      <Main className='flex flex-1 flex-col gap-4 sm:gap-6 min-w-0'>
        <div className='flex flex-wrap items-end justify-between gap-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Report</h2>
            <p className='text-muted-foreground'>
              Here&apos;s a list of your trades for this month!
            </p>
          </div>
        </div>

        <Tabs defaultValue="trade" className="w-full flex flex-col flex-1 min-w-0">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="trade">Trade Report</TabsTrigger>
            <TabsTrigger value="orph_otc">Orphanage OTC Trade Report</TabsTrigger>
            <TabsTrigger value="orph_sft">Orphanage SFT Trade Report</TabsTrigger>
            <TabsTrigger value="orph_dsl">Orphanage DSL Trade Report</TabsTrigger>
          </TabsList>

          <TabsContent value="trade" className="space-y-4 flex-1 flex flex-col min-w-0">
            <div className="flex flex-wrap gap-2 justify-between items-center">
              <TableFilterList
                filters={filters}
                onFiltersChange={setFilters}
                availableColumns={availableColumns}
              />
              <Button onClick={handleDownload} variant="outline" size="sm" className="shrink-0">
                <Download className="w-4 h-4 mr-2" />
                Download CSV
              </Button>
            </div>
            <div className="min-w-0">
              <TradesTable filters={filters} />
            </div>
          </TabsContent>

          <TabsContent value="orph_otc">
            <div className="text-center py-8">
              Orphanage OTC Trade Report - Coming Soon
            </div>
          </TabsContent>

          <TabsContent value="orph_sft">
            <div className="text-center py-8">
              Orphanage SFT Trade Report - Coming Soon
            </div>
          </TabsContent>

          <TabsContent value="orph_dsl">
            <div className="text-center py-8">
              Orphanage DSL Trade Report - Coming Soon
            </div>
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}
