import type { FilterRule, Trade } from './schema'

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000'

export async function fetchFilterRules(): Promise<FilterRule[]> {
  const response = await fetch(`${API_BASE_URL}/api/trade_filter_rules/`)
  if (!response.ok) {
    throw new Error('Failed to fetch filter rules')
  }
  const data = await response.json()
  return data.fields
}

export interface TradeResponse {
  data: Trade[]
  recordsTotal: number
  recordsFiltered: number
  draw: number
}

export async function fetchTrades(params: {
  start: number
  length: number
  order?: Array<{ column: number; dir: 'asc' | 'desc' }>
  filter?: Record<string, unknown>
  draw?: number
}): Promise<TradeResponse> {
  const searchParams = new URLSearchParams({
    start: params.start.toString(),
    length: params.length.toString(),
    draw: (params.draw || 1).toString(),
  })

  if (params.order && params.order.length > 0) {
    params.order.forEach((order, index) => {
      searchParams.append(`order[${index}][column]`, order.column.toString())
      searchParams.append(`order[${index}][dir]`, order.dir)
    })
  }

  if (params.filter) {
    // Format filters to match Django's expected structure
    const formattedFilters = Object.entries(params.filter).map(([key, value]) => ({
      field: { value: key },
      operator: { value: 'eq' },
      value: { value: value }
    }))
    searchParams.append('filter', JSON.stringify(formattedFilters))
  }

  const response = await fetch(`${API_BASE_URL}/api/trade_report/?${searchParams}`)
  if (!response.ok) {
    throw new Error('Failed to fetch trades')
  }
  return response.json()
}