import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppWrapper } from '@/components/app-wrapper'
import { Dashboard } from '@/features/dashboard'

const rootElement = document.getElementById('root')
if (rootElement) {
    createRoot(rootElement).render(
        <StrictMode>
            <AppWrapper>
                <Dashboard />
            </AppWrapper>
        </StrictMode>
    )
}
