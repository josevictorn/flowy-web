import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/financial/')({
  component: FinancialComponent,
})

function FinancialComponent() {
  return (
    <div className="flex items-center justify-center w-full h-screen">
      Hello "/_app/financial/"!
    </div>
  )
}
