import { createFileRoute } from '@tanstack/react-router'

function NotFoundError() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-red-600">404</h1>
      <p className="text-lg">Page Not Found</p>
    </div>
  )
}

export const Route = createFileRoute('/(errors)/404')({
  component: NotFoundError,
})
