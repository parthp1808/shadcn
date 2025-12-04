import { createFileRoute } from '@tanstack/react-router'

function GeneralError() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-red-600">500</h1>
      <p className="text-lg">Internal Server Error</p>
    </div>
  )
}

export const Route = createFileRoute('/(errors)/500')({
  component: GeneralError,
})
