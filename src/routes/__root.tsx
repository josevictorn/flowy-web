import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import type { User } from 'better-auth'
import { Toaster } from '@/components/ui/sonner'
import type { Session } from '@/modules/auth/services/types'

type RouteContext = {
  authentication: Session | null
  user: User | null
}

export const Route = createRootRouteWithContext<RouteContext>()({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <Outlet />
      <Toaster richColors />
    </>
  )
}
