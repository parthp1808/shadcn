import { createFileRoute } from '@tanstack/react-router'

function UnauthorizedError() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-red-600">401</h1>
      <p className="text-lg">Unauthorized Access</p>
    </div>
  )
}

export const Route = createFileRoute('/(errors)/401')({
  component: UnauthorizedError,
})
