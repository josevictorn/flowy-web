import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { Eclipse } from 'lucide-react'

export const Route = createFileRoute('/_auth')({
  component: AuthLayout,
  beforeLoad: async ({ context }) => {
    const session = context.authentication

    if (session) {
      throw redirect({
        to: '/dashboard',
      })
    }
  },
})

function AuthLayout() {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2 antialiased">
      <div className="border-foreground/5 bg-muted text-muted-foreground h-full flex-col justify-between border-r p-10 hidden md:flex">
        <div className="text-foreground flex items-center gap-3 text-lg">
          <Eclipse className="size-5" />
          <span className="font-semibold">flowy.app</span>
        </div>
        <footer className="text-sm">
          &copy; flowy.app - {new Date().getFullYear()}
        </footer>
      </div>

      <div className="relative flex flex-col items-center justify-center">
        <Outlet />
      </div>
    </div>
  )
}
