import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/clients/')({
  component: ClientsComponent,
})

function ClientsComponent() {
  return (
    <div className="flex items-center justify-center w-full h-screen">
      Hello "/_app/clients/"!
    </div>
  )
}
