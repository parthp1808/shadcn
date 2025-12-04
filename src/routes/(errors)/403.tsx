import { createFileRoute } from '@tanstack/react-router'

function ForbiddenError() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-red-600">403</h1>
      <p className="text-lg">Forbidden</p>
    </div>
  )
}

export const Route = createFileRoute('/(errors)/403')({
  component: ForbiddenError,
})
