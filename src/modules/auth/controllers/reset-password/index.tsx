import { useState } from 'react'
import { toast } from 'sonner'
import { auth } from '@/lib/auth'
import { helpers } from '@/utils'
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
          helpers.toastBetterAuthError(
            context,
            'Erro ao solicitar redefinição de senha. Tente novamente mais tarde.',
          )
        },
        onSuccess() {
          setIsPending(false)
          toast.success('Email de redefinição de senha enviado!', {
            description:
              'Se esse email estiver cadastrado em nosso sistema, em breve você receberá um email com instruções para redefinir sua senha.',
          })
        },
      },
    )
  }

  return children({ requestResetPassword, isPending })
}
