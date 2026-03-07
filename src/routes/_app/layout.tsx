import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { Header } from '@/components/header'

export const Route = createFileRoute('/_app')({
  component: AppLayout,
  beforeLoad: async ({ context }) => {
    const session = context.authentication
    const user = context.user

    if (!session) {
      throw redirect({
        to: '/sign-in',
        search: {
          redirect: location.href,
        },
      })
    }

    const isOnboardingRoute = location.pathname === '/onboarding'
    const isAcceptingInviteRoute =
      location.pathname.includes(`/accept-invitation/`)

    if (
      user &&
      !session.activeOrganizationId &&
      !isOnboardingRoute &&
      !isAcceptingInviteRoute
    ) {
      throw redirect({
        to: '/onboarding',
        search: {
          redirect: location.href,
        },
      })
    }
  },
})

function AppLayout() {
  return (
    <div className="h-screen w-screen overflow-hidden">
      <Header />
      <Outlet />
    </div>
  )
}
