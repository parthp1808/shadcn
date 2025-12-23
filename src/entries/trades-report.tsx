import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppWrapper } from '@/components/app-wrapper'
import { TradesReport } from '@/features/trades_report'

const rootElement = document.getElementById('root')
if (rootElement) {
    createRoot(rootElement).render(
        <StrictMode>
            <AppWrapper>
                <TradesReport />
            </AppWrapper>
        </StrictMode>
    )
}
