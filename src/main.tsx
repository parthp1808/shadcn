import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { AppWrapper } from '@/components/app-wrapper'
import { TradesReportV2 } from '@/features/trades_report_v2'

/**
 * DEVELOPMENT ENTRY POINT
 * This file is only used by 'npm run dev' for local development.
 * In production, Django uses the discrete entries in src/entries/*.tsx.
 */

const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  // Set default direction to LTR
  document.documentElement.setAttribute('dir', 'ltr')

  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <AppWrapper>
        <TradesReportV2 />
      </AppWrapper>
    </StrictMode>
  )
}
