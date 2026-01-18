import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import type { Session } from '@/modules/auth/services/types'

type RouteContext = {
  authentication: Session | null
}

export const Route = createRootRouteWithContext<RouteContext>()({
  component: RootComponent,
})

function RootComponent() {
  return <Outlet />
}
