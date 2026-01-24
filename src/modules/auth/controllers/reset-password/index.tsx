import { useState } from 'react'
import { auth } from '@/lib/auth'
import type { ResetPasswordBody } from '../../services/types'
import type { ResetPasswordControllerChildrenProps } from './types'

type ResetPasswordControllerProps =
  ChildrenController<ResetPasswordControllerChildrenProps>

export function ResetPasswordController({
  children,
}: ResetPasswordControllerProps) {
  const [isPending, setIsPending] = useState(false)

  async function requestResetPassword({ email }: ResetPasswordBody) {
    setIsPending(true)

    auth.requestPasswordReset(
      { email, redirectTo: `${window.location.origin}/change-password` },
      {
        onError(context) {
          setIsPending(false)
          if (context.error.message) {
            alert(context.error.message)
          } else {
            alert('Erro ao solicitar redefinição de senha. Tente novamente.')
          }
        },
        onSuccess() {
          setIsPending(false)
          alert('E-mail de redefinição de senha enviado com sucesso.')
        },
      },
    )
  }

  return children({ requestResetPassword, isPending })
}
