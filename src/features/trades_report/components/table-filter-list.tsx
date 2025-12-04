import { useState } from 'react'
import { ListFilter, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { type TableFilter } from '../data/schema'
import { TableFilterItem } from './table-filter-item'

interface TableFilterListProps {
  filters: TableFilter[]
  onFiltersChange: (filters: TableFilter[]) => void
  availableColumns: Array<{ id: string; label: string }>
}

export function TableFilterList({
  filters,
  onFiltersChange,
  availableColumns,
}: TableFilterListProps) {
  const [open, setOpen] = useState(false)

  const addFilter = () => {
    if (availableColumns.length === 0) return

    const firstColumn = availableColumns[0]
    const newFilter: TableFilter = {
      id: firstColumn.id,
      value: '',
      operator: 'eq',
      variant: 'text',
    }
    onFiltersChange([...filters, newFilter])
  }

  const updateFilter = (index: number, updates: Partial<TableFilter>) => {
    const newFilters = [...filters]
    newFilters[index] = { ...newFilters[index], ...updates }
    onFiltersChange(newFilters)
  }

  const removeFilter = (index: number) => {
    const newFilters = filters.filter((_, i) => i !== index)
    onFiltersChange(newFilters)
  }

  const resetFilters = () => {
    onFiltersChange([])
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="font-normal">
          <ListFilter className="text-muted-foreground mr-2 h-4 w-4" />
          Filter
          {filters.length > 0 && (
            <Badge variant="secondary" className="ml-2 h-5 px-1.5 text-xs">
              {filters.length}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="min-w-[600px] w-auto max-w-[90vw] p-4" align="start">
        <div className="space-y-4">
          <div>
            <h4 className="font-medium leading-none">
              {filters.length > 0 ? 'Filters' : 'No filters applied'}
            </h4>
            <p className="text-sm text-muted-foreground mt-1">
              {filters.length > 0
                ? 'Modify filters to refine your results.'
                : 'Add filters to refine your results.'}
            </p>
          </div>

          {filters.length > 0 && (
            <div className="space-y-3">
              {filters.map((filter, index) => (
                <div key={index}>
                  <TableFilterItem
                    filter={filter}
                    availableColumns={availableColumns}
                    onUpdate={(updates) => updateFilter(index, updates)}
                    onRemove={() => removeFilter(index)}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <Button size="sm" onClick={addFilter} disabled={availableColumns.length === 0}>
              Add filter
            </Button>
            {filters.length > 0 && (
              <Button variant="outline" size="sm" onClick={resetFilters}>
                <X className="mr-2 h-4 w-4" />
                Reset
              </Button>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}