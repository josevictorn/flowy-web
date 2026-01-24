import { createFileRoute } from '@tanstack/react-router'
import { ResetPasswordForm } from '@/modules/auth/components/reset-password-form'
import { ResetPasswordController } from '@/modules/auth/controllers/reset-password'

export const Route = createFileRoute('/_auth/reset-password/')({
  component: ResetPassword,
})

function ResetPassword() {
  return (
    <ResetPasswordController>
      {(props) => <ResetPasswordForm {...props} />}
    </ResetPasswordController>
  )
}
