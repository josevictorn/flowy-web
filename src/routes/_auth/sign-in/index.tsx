import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { SignInForm } from '@/modules/auth/components/sign-in-form'
import { SignInController } from '@/modules/auth/controllers/sign-in'

export const Route = createFileRoute('/_auth/sign-in/')({
  component: RouteComponent,
  validateSearch: z.object({
    redirect: z.string().optional(),
  }),
})

function RouteComponent() {
  return (
    <SignInController>{(props) => <SignInForm {...props} />}</SignInController>
  )
}
