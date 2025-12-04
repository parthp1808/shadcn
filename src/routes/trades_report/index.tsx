import { createFileRoute } from '@tanstack/react-router'
import { TradesReport } from '@/features/trades_report'

export const Route = createFileRoute('/trades_report/')({
  component: TradesReport,
})
