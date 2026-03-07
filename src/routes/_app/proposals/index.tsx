import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/proposals/')({
  component: ProposalsComponent,
})

function ProposalsComponent() {
  return (
    <div className="flex items-center justify-center w-full h-screen">
      Hello "/_app/proposals/"!
    </div>
  )
}
