import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppWrapper } from '@/components/app-wrapper'
import { TradesReportV2 } from '@/features/trades_report_v2'

const rootElement = document.getElementById('root')
if (rootElement) {
    createRoot(rootElement).render(
        <StrictMode>
            <AppWrapper>
                <TradesReportV2 />
            </AppWrapper>
        </StrictMode>
    )
}
