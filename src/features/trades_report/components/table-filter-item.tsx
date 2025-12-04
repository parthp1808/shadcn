import { useState } from 'react'
import { X, Check, ChevronsUpDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandInput, CommandList } from '@/components/ui/command'
import { DateRangePicker } from '@/components/date-range-picker'
import { cn } from '@/lib/utils'
import { type TableFilter } from '../data/schema'
import { getFilterOperators, getColumnVariant } from '../lib/filters'

interface TableFilterItemProps {
  filter: TableFilter
  availableColumns: Array<{ id: string; label: string }>
  onUpdate: (updates: Partial<TableFilter>) => void
  onRemove: () => void
}

export function TableFilterItem({
  filter,
  availableColumns,
  onUpdate,
  onRemove,
}: TableFilterItemProps) {
  const [columnOpen, setColumnOpen] = useState(false)
  const [operatorOpen, setOperatorOpen] = useState(false)

  const operators = getFilterOperators(filter.variant)
  const selectedColumn = availableColumns.find(col => col.id === filter.id)
  const selectedOperator = operators.find((op: any) => op.value === filter.operator)

  const handleColumnChange = (columnId: string) => {
    const variant = getColumnVariant(columnId)
    const newOperators = getFilterOperators(variant)
    const defaultOperator = newOperators[0]?.value || 'eq'
    onUpdate({
      id: columnId,
      variant,
      operator: defaultOperator,
      value: '',
    })
    setColumnOpen(false)
  }

  const handleOperatorChange = (operator: TableFilter['operator']) => {
    onUpdate({ operator, value: '' })
    setOperatorOpen(false)
  }

  const renderInput = () => {
    if (filter.operator === 'isEmpty' || filter.operator === 'isNotEmpty') {
      return null
    }

    if (filter.variant === 'date') {
      if (filter.operator === 'isBetween') {
        const values = Array.isArray(filter.value) ? filter.value : ['', '']
        const from = values[0] ? new Date(values[0]) : undefined
        const to = values[1] ? new Date(values[1]) : undefined
        
        return (
          <DateRangePicker
            value={{ from, to }}
            onChange={(range) => {
              if (!range) {
                onUpdate({ value: ['', ''] })
                return
              }
              const newValues = [
                range.from ? range.from.toISOString().split('T')[0] : '',
                range.to ? range.to.toISOString().split('T')[0] : '',
              ]
              onUpdate({ value: newValues })
            }}
            placeholder="Select date range"
            className="min-w-[280px]"
          />
        )
      } else {
        return (
          <Input
            type="date"
            value={filter.value || ''}
            onChange={(e) => onUpdate({ value: e.target.value })}
            className="h-8 w-40"
          />
        )
      }
    }

    if (filter.variant === 'number') {
      if (filter.operator === 'isBetween') {
        const values = Array.isArray(filter.value) ? filter.value : ['', '']
        return (
          <div className="flex items-center gap-1">
            <Input
              type="number"
              placeholder="Min"
              value={values[0] || ''}
              onChange={(e) => {
                const newValues = [...values]
                newValues[0] = e.target.value
                onUpdate({ value: newValues })
              }}
              className="h-8 w-20"
            />
            <span className="text-xs text-muted-foreground">to</span>
            <Input
              type="number"
              placeholder="Max"
              value={values[1] || ''}
              onChange={(e) => {
                const newValues = [...values]
                newValues[1] = e.target.value
                onUpdate({ value: newValues })
              }}
              className="h-8 w-20"
            />
          </div>
        )
      } else {
        return (
          <Input
            type="number"
            placeholder="Enter value"
            value={filter.value || ''}
            onChange={(e) => onUpdate({ value: e.target.value })}
            className="h-8 w-24"
          />
        )
      }
    }

    if (filter.variant === 'list') {
      // For list type, show a select with predefined options
      const options = filter.id === 'Own Entity' ? [
        { id: 'Entity A', label: 'Entity A' },
        { id: 'Entity B', label: 'Entity B' },
        { id: 'Entity C', label: 'Entity C' },
      ] : []

      return (
        <Select
          value={filter.value || ''}
          onValueChange={(value) => onUpdate({ value })}
        >
          <SelectTrigger className="h-8 w-40">
            <SelectValue placeholder="Select option" />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.id} value={option.id}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )
    }

    // Default text input
    return (
      <Input
        placeholder="Enter value"
        value={filter.value || ''}
        onChange={(e) => onUpdate({ value: e.target.value })}
        className="h-8 w-40"
      />
    )
  }

  return (
    <div className="grid grid-cols-[180px_180px_1fr_auto] items-center gap-2">
      <Popover open={columnOpen} onOpenChange={setColumnOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={columnOpen}
            className="h-8 w-full justify-between"
          >
            <span className="truncate">{selectedColumn?.label || "Select column"}</span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0" align="start">
          <Command>
            <CommandInput placeholder="Search columns..." />
            <CommandList>
              <CommandEmpty>No columns found.</CommandEmpty>
              <CommandGroup>
                {availableColumns.map((column) => (
                  <CommandItem
                    key={column.id}
                    value={column.id}
                    onSelect={() => handleColumnChange(column.id)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        filter.id === column.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {column.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <Popover open={operatorOpen} onOpenChange={setOperatorOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={operatorOpen}
            className="h-8 w-full justify-between"
          >
            <span className="truncate">{selectedOperator?.label || "Select operator"}</span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[120px] p-0">
          <Command>
            <CommandList>
              <CommandEmpty>No operators found.</CommandEmpty>
              <CommandGroup>
                {operators.map((op: any) => (
                  <CommandItem
                    key={op.value}
                    value={op.value}
                    onSelect={() => handleOperatorChange(op.value)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        filter.operator === op.value ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {op.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <div className="min-w-0">
        {renderInput()}
      </div>

      <Button variant="ghost" size="sm" onClick={onRemove} className="h-8 w-8 p-0 shrink-0">
        <X className="h-4 w-4" />
      </Button>
    </div>
  )
}