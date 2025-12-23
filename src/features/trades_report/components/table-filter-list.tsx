import { useState } from 'react'
import { ListFilter } from 'lucide-react'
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
  const [draftFilters, setDraftFilters] = useState<TableFilter[]>(filters)

  // Sync draft with actual filters when popover opens
  const handleOpenChange = (newOpen: boolean) => {
    if (newOpen) {
      setDraftFilters(filters)
    }
    setOpen(newOpen)
  }

  const addFilter = () => {
    if (availableColumns.length === 0) return

    const firstColumn = availableColumns[0]
    const newFilter: TableFilter = {
      id: firstColumn.id,
      value: '',
      operator: 'eq',
      variant: 'text',
    }
    setDraftFilters([...draftFilters, newFilter])
  }

  const updateFilter = (index: number, updates: Partial<TableFilter>) => {
    const newFilters = [...draftFilters]
    newFilters[index] = { ...newFilters[index], ...updates }
    setDraftFilters(newFilters)
  }

  const removeFilter = (index: number) => {
    const newFilters = draftFilters.filter((_, i) => i !== index)
    setDraftFilters(newFilters)
  }

  const handleApply = () => {
    // Optional: Filter out empty values before applying
    const validFilters = draftFilters.filter(f => {
      if (['isEmpty', 'isNotEmpty'].includes(f.operator)) return true
      if (Array.isArray(f.value)) return f.value.length > 0
      return f.value !== '' && f.value !== null && f.value !== undefined
    })

    onFiltersChange(validFilters)
    setOpen(false)
  }

  const handleReset = () => {
    setDraftFilters([])
    onFiltersChange([])
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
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
      <PopoverContent className="min-w-[500px] w-auto max-w-[90vw] p-4" align="start">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <div>
              <h4 className="font-semibold text-sm">Filters</h4>
              <p className="text-xs text-muted-foreground mt-0.5">Refine your report results.</p>
            </div>
            {draftFilters.length > 0 && (
              <Button variant="ghost" size="sm" onClick={handleReset} className="h-8 text-xs text-red-600 hover:text-red-700 hover:bg-red-50">
                Reset All
              </Button>
            )}
          </div>

          <div className="max-h-[300px] overflow-y-auto pr-1">
            {draftFilters.length > 0 ? (
              <div className="space-y-3 pt-1">
                {draftFilters.map((filter, index) => (
                  <TableFilterItem
                    key={index}
                    filter={filter}
                    availableColumns={availableColumns}
                    onUpdate={(updates) => updateFilter(index, updates)}
                    onRemove={() => removeFilter(index)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-sm text-muted-foreground italic border-2 border-dashed rounded-lg">
                No filters added yet.
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t mt-4">
            <Button variant="outline" size="sm" onClick={addFilter} disabled={availableColumns.length === 0}>
              Add filter row
            </Button>

            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleApply} className="min-w-[80px]">
                Apply
              </Button>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}