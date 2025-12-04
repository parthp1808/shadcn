import { z } from 'zod'

export const tradeSchema = z.object({
  'Trade ID': z.string(),
  'Counterparty ID': z.string(),
  'Counterparty': z.string(),
  'Own Entity': z.string(),
  'Product': z.string(),
  'Start Date': z.string(),
  'Maturity Date': z.string(),
  'Notional Received': z.number(),
  'Currency Received': z.string(),
  'Notional Paid': z.number(),
  'Currency Paid': z.string(),
  'MtM': z.number(),
})

export type Trade = z.infer<typeof tradeSchema>

export const filterRuleSchema = z.object({
  id: z.string(),
  type: z.enum(['list', 'date', 'text']),
  label: z.string(),
  list: z.array(z.object({ id: z.union([z.string(), z.number()]), label: z.string() })).optional(),
})

export type FilterRule = z.infer<typeof filterRuleSchema>

export const filterSchema = z.record(z.string(), z.any())

export type Filter = z.infer<typeof filterSchema>

export const dateRangeSchema = z.object({
  operator: z.enum(['on', 'before', 'after', 'between', 'is_empty']),
  date1: z.string().optional(),
  date2: z.string().optional(),
})

export type DateRange = z.infer<typeof dateRangeSchema>

export const tableFilterSchema = z.object({
  id: z.string(),
  value: z.any(),
  operator: z.enum(['eq', 'ne', 'lt', 'gt', 'lte', 'gte', 'contains', 'notContains', 'startsWith', 'endsWith', 'isEmpty', 'isNotEmpty', 'isBetween']),
  variant: z.enum(['text', 'number', 'date', 'list']),
})

export type TableFilter = z.infer<typeof tableFilterSchema>
