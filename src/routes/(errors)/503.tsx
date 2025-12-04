import { createFileRoute } from '@tanstack/react-router'

function MaintenanceError() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-red-600">503</h1>
      <p className="text-lg">Service Unavailable</p>
    </div>
  )
}

export const Route = createFileRoute('/(errors)/503')({
  component: MaintenanceError,
})
