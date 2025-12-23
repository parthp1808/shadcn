import { useQuery } from '@tanstack/react-query'
import { type Trade, type TableFilter } from '../trades_report/data/schema'

export interface TradeResponse {
    data: Trade[]
    total: number
    pageCount: number
}

export interface TradeQueryParams {
    pageIndex: number
    pageSize: number
    sorting: { id: string; desc: boolean }[]
    filters: TableFilter[]
}

export function useTrades(params: TradeQueryParams) {
    return useQuery({
        queryKey: ['trades', params],
        queryFn: async () => {
            // In a real app, this would be a clean API call:
            // const { data } = await axios.get<TradeResponse>('/api/v2/trades', { params })
            // return data

            // Mocking the "standard" API behavior
            console.log('API call with clean params:', params)
            await new Promise(resolve => setTimeout(resolve, 600))

            return {
                data: mockTrades.slice(0, params.pageSize),
                total: 100,
                pageCount: 10
            }
        }
    })
}

const mockTrades: Trade[] = [
    {
        'Trade ID': 'T-1001',
        'Counterparty ID': 'CP-99',
        'Counterparty': 'Goldman Sachs',
        'Own Entity': 'AlgoX NY',
        'Product': 'IRS',
        'Start Date': '2025-01-10',
        'Maturity Date': '2030-01-10',
        'Notional Received': 50000000,
        'Currency Received': 'USD',
        'Notional Paid': 50000000,
        'Currency Paid': 'USD',
        'MtM': 1250000
    }
]
