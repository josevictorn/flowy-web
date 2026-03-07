import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/contracts/')({
  component: ContractsComponent,
})

function ContractsComponent() {
  return (
    <div className="flex items-center justify-center w-full h-screen">
      Hello "/_app/contracts/"!
    </div>
  )
}
