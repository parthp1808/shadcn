import { type ColumnDef } from '@tanstack/react-table'
import { DataTableColumnHeader } from '@/components/data-table'
import { type Trade } from '../data/schema'

export const tradesColumns: ColumnDef<Trade>[] = [
  {
    accessorKey: 'Trade ID',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Transaction ID' />
    ),
    cell: ({ row }) => (
      <a
        href={`/trade/${row.getValue('Trade ID')}`}
        className='text-blue-600 hover:underline whitespace-nowrap'
      >
        {row.getValue('Trade ID')}
      </a>
    ),
    meta: {
      className: 'min-w-[120px]',
    },
  },
  {
    accessorKey: 'Counterparty ID',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Counterparty ID' />
    ),
    cell: ({ row }) => <div className='whitespace-nowrap'>{row.getValue('Counterparty ID')}</div>,
    meta: {
      className: 'min-w-[120px]',
    },
  },
  {
    accessorKey: 'Counterparty',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Counterparty' />
    ),
    cell: ({ row }) => <div className='max-w-[150px] truncate' title={row.getValue('Counterparty')}>{row.getValue('Counterparty')}</div>,
    meta: {
      className: 'min-w-[100px]',
    },
  },
  {
    accessorKey: 'Own Entity',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Own' />
    ),
    cell: ({ row }) => <div className='whitespace-nowrap'>{row.getValue('Own Entity')}</div>,
    meta: {
      className: 'min-w-[80px]',
    },
  },
  {
    accessorKey: 'Product',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Product' />
    ),
    cell: ({ row }) => <div className='max-w-[120px] truncate' title={row.getValue('Product')}>{row.getValue('Product')}</div>,
    meta: {
      className: 'min-w-[80px]',
    },
  },
  {
    accessorKey: 'Start Date',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Start Date' />
    ),
    cell: ({ row }) => <div className='whitespace-nowrap'>{row.getValue('Start Date')}</div>,
    enableSorting: false,
    meta: {
      className: 'min-w-[100px]',
    },
  },
  {
    accessorKey: 'Maturity Date',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Maturity Date' />
    ),
    cell: ({ row }) => <div className='whitespace-nowrap'>{row.getValue('Maturity Date')}</div>,
    meta: {
      className: 'min-w-[100px]',
    },
  },
  {
    accessorKey: 'Notional Received',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Rec Notional' />
    ),
    cell: ({ row }) => (
      <div className='text-right whitespace-nowrap'>
        {Math.floor(row.getValue('Notional Received')).toLocaleString()}
      </div>
    ),
    enableSorting: false,
    meta: {
      className: 'min-w-[110px]',
    },
  },
  {
    accessorKey: 'Currency Received',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Rec Currency' />
    ),
    cell: ({ row }) => <div className='whitespace-nowrap'>{row.getValue('Currency Received')}</div>,
    enableSorting: false,
    meta: {
      className: 'min-w-[80px]',
    },
  },
  {
    accessorKey: 'Notional Paid',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Paid Notional' />
    ),
    cell: ({ row }) => (
      <div className='text-right whitespace-nowrap'>
        {Math.floor(row.getValue('Notional Paid')).toLocaleString()}
      </div>
    ),
    enableSorting: false,
    meta: {
      className: 'min-w-[110px]',
    },
  },
  {
    accessorKey: 'Currency Paid',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Paid Currency' />
    ),
    cell: ({ row }) => <div className='whitespace-nowrap'>{row.getValue('Currency Paid')}</div>,
    enableSorting: false,
    meta: {
      className: 'min-w-[80px]',
    },
  },
  {
    accessorKey: 'MtM',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='MtM' />
    ),
    cell: ({ row }) => (
      <div className='text-right whitespace-nowrap'>
        {Math.floor(row.getValue('MtM')).toLocaleString()}
      </div>
    ),
    meta: {
      className: 'min-w-[90px]',
    },
  },
]