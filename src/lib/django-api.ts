/**
 * Django API Utilities
 * Helper functions for interacting with Django backend APIs
 */

/**
 * Get Django context passed from template
 */
export function getDjangoContext() {
  if (typeof window === 'undefined') return null
  return (window as any).DJANGO_CONTEXT || null
}

/**
 * Get CSRF token for Django API calls
 */
export function getCsrfToken(): string {
  const context = getDjangoContext()
  return context?.csrfToken || ''
}

/**
 * Get API base URL
 */
export function getApiBaseUrl(): string {
  const context = getDjangoContext()
  return context?.apiBaseUrl || '/api/trade-report/'
}

/**
 * Get filter rules API URL
 */
export function getFilterRulesUrl(): string {
  const context = getDjangoContext()
  return context?.apiFilterRulesUrl || '/api/trade-filter-rules/'
}

/**
 * Trade filter rule type from Django API
 * Based on reportfilterrules.py
 */
export interface TradeFilterRule {
  id: string // 'own', 'maturity_date', 'fac', 'valdate'
  type: 'list' | 'date' | 'text' | 'number' | 'boolean'
  label: string
  list?: Array<{ id: string | number; label: string }> // For type='list'
}

/**
 * Fetch trade filter rules from Django API
 */
export async function fetchTradeFilterRules(): Promise<TradeFilterRule[]> {
  try {
    const url = getFilterRulesUrl()
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for Django session
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch filter rules: ${response.statusText}`)
    }

    const data = await response.json()
    return data.fields || []
  } catch (error) {
    console.error('Error fetching trade filter rules:', error)
    return []
  }
}

/**
 * Fetch trades data from Django API
 */
export interface TradeApiParams {
  start?: number
  length?: number
  draw?: number
  search?: string
  order?: Array<{ column: number; dir: 'asc' | 'desc' }>
  columns?: Array<{ data: string; searchable?: boolean; orderable?: boolean }>
  // Add filter parameter as needed
  filter?: string
}

export interface TradeApiResponse {
  draw: number
  recordsTotal: number
  recordsFiltered: number
  data: any[]
  // Add other response fields as needed
}

/**
 * Fetch trades from Django API
 */
export async function fetchTrades(params: TradeApiParams): Promise<TradeApiResponse> {
  try {
    const url = getApiBaseUrl()
    
    // Convert params to URLSearchParams for GET request
    const queryParams = new URLSearchParams()
    
    if (params.start !== undefined) queryParams.append('start', params.start.toString())
    if (params.length !== undefined) queryParams.append('length', params.length.toString())
    if (params.draw !== undefined) queryParams.append('draw', params.draw.toString())
    if (params.search) queryParams.append('search[value]', params.search)
    if (params.filter) queryParams.append('filter', params.filter)
    
    // Add order parameters
    if (params.order && params.order.length > 0) {
      params.order.forEach((order, index) => {
        queryParams.append(`order[${index}][column]`, order.column.toString())
        queryParams.append(`order[${index}][dir]`, order.dir)
      })
    }
    
    // Add column parameters
    if (params.columns && params.columns.length > 0) {
      params.columns.forEach((col, index) => {
        queryParams.append(`columns[${index}][data]`, col.data)
        if (col.searchable !== undefined) {
          queryParams.append(`columns[${index}][searchable]`, col.searchable.toString())
        }
        if (col.orderable !== undefined) {
          queryParams.append(`columns[${index}][orderable]`, col.orderable.toString())
        }
      })
    }

    const response = await fetch(`${url}?${queryParams.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch trades: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error fetching trades:', error)
    throw error
  }
}

/**
 * Example usage of filter rules:
 * 
 * const filterRules = await fetchTradeFilterRules()
 * 
 * filterRules will be:
 * [
 *   {
 *     id: "own",
 *     type: "list",
 *     label: "Own Entity",
 *     list: [
 *       { id: 1, label: "ENT1" },
 *       { id: 2, label: "ENT2" },
 *       ...
 *     ]
 *   },
 *   {
 *     id: "maturity_date",
 *     type: "date",
 *     label: "Maturity Date"
 *   },
 *   {
 *     id: "fac",
 *     type: "text",
 *     label: "Legal Entity"
 *   },
 *   {
 *     id: "valdate",
 *     type: "date",
 *     label: "Report Date"
 *   }
 * ]
 */
