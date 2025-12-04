import { useEffect, useState, useCallback } from 'react'
import {
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DataTablePagination } from '@/components/data-table'
import { type Trade } from '../data/schema'
import { type TableFilter } from '../data/schema'
import { tradesColumns as columns } from './trades-columns'

type TradesTableProps = {
  filters: TableFilter[]
}

export function TradesTable({ filters }: TradesTableProps) {
  const [data, setData] = useState<Trade[]>([])
  const [loading, setLoading] = useState(false)
  const [totalRecords, setTotalRecords] = useState(0)
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 12,
  })

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      // TODO: Replace with actual API call for server-side filtering
      // Example API integration:
      // const params = new URLSearchParams({
      //   page: String(pagination.pageIndex),
      //   pageSize: String(pagination.pageSize),
      //   filters: JSON.stringify(filters),
      //   sort: JSON.stringify(sorting),
      // })
      // const response = await fetch(`/api/trades?${params}`)
      // const { data, total } = await response.json()
      // setData(data)
      // setTotalRecords(total)
      
      // Mock data for development
      let mockData: Trade[] = [
        {
          'Trade ID': 'TRADE001',
          'Counterparty ID': 'CP001',
          'Counterparty': 'Bank ABC',
          'Own Entity': 'Entity A',
          'Product': 'Swap',
          'Start Date': '2023-01-01',
          'Maturity Date': '2024-01-01',
          'Notional Received': 1000000,
          'Currency Received': 'USD',
          'Notional Paid': 1000000,
          'Currency Paid': 'EUR',
          'MtM': 50000
        },
        {
          'Trade ID': 'TRADE002',
          'Counterparty ID': 'CP002',
          'Counterparty': 'Bank XYZ',
          'Own Entity': 'Entity B',
          'Product': 'Option',
          'Start Date': '2023-02-01',
          'Maturity Date': '2024-02-01',
          'Notional Received': 2000000,
          'Currency Received': 'GBP',
          'Notional Paid': 2000000,
          'Currency Paid': 'USD',
          'MtM': -25000
        },
        {
          'Trade ID': 'TRADE003',
          'Counterparty ID': 'CP003',
          'Counterparty': 'Bank DEF',
          'Own Entity': 'Entity A',
          'Product': 'Forward',
          'Start Date': '2023-03-01',
          'Maturity Date': '2024-03-01',
          'Notional Received': 1500000,
          'Currency Received': 'EUR',
          'Notional Paid': 1500000,
          'Currency Paid': 'JPY',
          'MtM': 75000
        }
      ]

      // Apply filters
      if (filters.length > 0) {
        mockData = mockData.filter((trade) => {
          return filters.every((filter) => {
            const value = trade[filter.id as keyof Trade]
            const filterValue = filter.value

            if (filter.operator === 'isEmpty') {
              return !value || value === ''
            }

            if (filter.operator === 'isNotEmpty') {
              return value && value !== ''
            }

            if (!filterValue || filterValue === '') {
              return true
            }

            switch (filter.operator) {
              case 'eq':
                return String(value) === String(filterValue)
              case 'ne':
                return String(value) !== String(filterValue)
              case 'contains':
                return String(value).toLowerCase().includes(String(filterValue).toLowerCase())
              case 'notContains':
                return !String(value).toLowerCase().includes(String(filterValue).toLowerCase())
              case 'startsWith':
                return String(value).toLowerCase().startsWith(String(filterValue).toLowerCase())
              case 'endsWith':
                return String(value).toLowerCase().endsWith(String(filterValue).toLowerCase())
              case 'gt':
                if (filter.variant === 'number') {
                  return Number(value) > Number(filterValue)
                }
                if (filter.variant === 'date') {
                  return new Date(String(value)) > new Date(String(filterValue))
                }
                return false
              case 'lt':
                if (filter.variant === 'number') {
                  return Number(value) < Number(filterValue)
                }
                if (filter.variant === 'date') {
                  return new Date(String(value)) < new Date(String(filterValue))
                }
                return false
              case 'gte':
                if (filter.variant === 'number') {
                  return Number(value) >= Number(filterValue)
                }
                if (filter.variant === 'date') {
                  return new Date(String(value)) >= new Date(String(filterValue))
                }
                return false
              case 'lte':
                if (filter.variant === 'number') {
                  return Number(value) <= Number(filterValue)
                }
                if (filter.variant === 'date') {
                  return new Date(String(value)) <= new Date(String(filterValue))
                }
                return false
              case 'isBetween':
                if (Array.isArray(filterValue) && filterValue.length === 2) {
                  if (filter.variant === 'number') {
                    const numValue = Number(value)
                    const min = Number(filterValue[0])
                    const max = Number(filterValue[1])
                    return numValue >= min && numValue <= max
                  }
                  if (filter.variant === 'date') {
                    const dateValue = new Date(String(value))
                    const startDate = new Date(filterValue[0])
                    const endDate = new Date(filterValue[1])
                    return dateValue >= startDate && dateValue <= endDate
                  }
                }
                return false
              default:
                return true
            }
          })
        })
      }

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))

      setData(mockData)
      setTotalRecords(mockData.length)
    } catch (_error) {
      // Handle error silently or show user message
    } finally {
      setLoading(false)
    }
  }, [sorting, pagination.pageIndex, pagination.pageSize, filters])

  useEffect(() => {
    fetchData()
  }, [pagination, sorting, filters])

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      pagination,
    },
    manualPagination: true,
    manualSorting: true,
    pageCount: Math.ceil(totalRecords / pagination.pageSize),
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className='flex flex-1 flex-col gap-4 min-w-0'>
      <div className='overflow-x-auto rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      colSpan={header.colSpan}
                      className={cn(
                        header.column.columnDef.meta?.className,
                        header.column.columnDef.meta?.thClassName
                      )}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={columns.length} className='h-24 text-center'>
                  Loading...
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        cell.column.columnDef.meta?.className,
                        cell.column.columnDef.meta?.tdClassName
                      )}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className='h-24 text-center'
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination table={table} className='mt-auto' />
    </div>
  )
}