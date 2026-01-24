import { createFileRoute } from '@tanstack/react-router'
import z from 'zod'
import { ChangePasswordForm } from '@/modules/auth/components/change-password-form'
import { ChangePasswordController } from '@/modules/auth/controllers/change-password'

export const Route = createFileRoute('/_auth/change-password/')({
  component: ChangePassword,
  validateSearch: z.object({
    token: z.string().optional(),
  }),
})

function ChangePassword() {
  return (
    <ChangePasswordController>
      {(props) => <ChangePasswordForm {...props} />}
    </ChangePasswordController>
  )
}
