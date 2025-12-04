import { type TableFilter } from '../data/schema'

export const FILTER_OPERATORS = {
  text: [
    { label: 'Contains', value: 'contains' as const },
    { label: 'Does not contain', value: 'notContains' as const },
    { label: 'Is', value: 'eq' as const },
    { label: 'Is not', value: 'ne' as const },
    { label: 'Starts with', value: 'startsWith' as const },
    { label: 'Ends with', value: 'endsWith' as const },
    { label: 'Is empty', value: 'isEmpty' as const },
    { label: 'Is not empty', value: 'isNotEmpty' as const },
  ],
  number: [
    { label: 'Is', value: 'eq' as const },
    { label: 'Is not', value: 'ne' as const },
    { label: 'Greater than', value: 'gt' as const },
    { label: 'Less than', value: 'lt' as const },
    { label: 'Greater than or equal', value: 'gte' as const },
    { label: 'Less than or equal', value: 'lte' as const },
    { label: 'Is between', value: 'isBetween' as const },
  ],
  date: [
    { label: 'Is', value: 'eq' as const },
    { label: 'Is not', value: 'ne' as const },
    { label: 'Before', value: 'lt' as const },
    { label: 'After', value: 'gt' as const },
    { label: 'Is between', value: 'isBetween' as const },
    { label: 'Is empty', value: 'isEmpty' as const },
    { label: 'Is not empty', value: 'isNotEmpty' as const },
  ],
  list: [
    { label: 'Is', value: 'eq' as const },
    { label: 'Is not', value: 'ne' as const },
  ],
}

export function getFilterOperators(variant: TableFilter['variant']) {
  return FILTER_OPERATORS[variant] || []
}

export function getDefaultOperator(variant: TableFilter['variant']): TableFilter['operator'] {
  switch (variant) {
    case 'text':
      return 'contains'
    case 'number':
      return 'eq'
    case 'date':
      return 'eq'
    case 'list':
      return 'eq'
    default:
      return 'eq'
  }
}

export function getColumnLabel(id: string): string {
  const labels: Record<string, string> = {
    'Trade ID': 'Trade ID',
    'Counterparty ID': 'Counterparty ID',
    'Counterparty': 'Counterparty',
    'Own Entity': 'Own Entity',
    'Product': 'Product',
    'Start Date': 'Start Date',
    'Maturity Date': 'Maturity Date',
    'Notional Received': 'Notional Received',
    'Currency Received': 'Currency Received',
    'Notional Paid': 'Notional Paid',
    'Currency Paid': 'Currency Paid',
    'MtM': 'MtM',
  }
  return labels[id] || id
}

export function getColumnVariant(id: string): TableFilter['variant'] {
  const variants: Record<string, TableFilter['variant']> = {
    'Trade ID': 'text',
    'Counterparty ID': 'text',
    'Counterparty': 'text',
    'Own Entity': 'list',
    'Product': 'text',
    'Start Date': 'date',
    'Maturity Date': 'date',
    'Notional Received': 'number',
    'Currency Received': 'text',
    'Notional Paid': 'number',
    'Currency Paid': 'text',
    'MtM': 'number',
  }
  return variants[id] || 'text'
}