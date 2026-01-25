import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { toast } from 'sonner'
import { auth } from '@/lib/auth'
import { Route } from '@/routes/_auth/change-password'
import { helpers } from '@/utils'
import type { ChangePasswordBody } from '../../services/types'
import type { ChangePasswordControllerChildrenProps } from './types'

type ChangePasswordControllerProps =
  ChildrenController<ChangePasswordControllerChildrenProps>

export function ChangePasswordController({
  children,
}: ChangePasswordControllerProps) {
  const { token } = Route.useSearch()
  const navigate = useNavigate()

  const [isPending, setIsPending] = useState(false)

  async function requestChangePassword(data: ChangePasswordBody) {
    setIsPending(true)

    if (!token) {
      setIsPending(false)
      toast.error('Token de redefinição de senha inválido.')
      return
    }

    auth.resetPassword(
      { ...data, token },
      {
        onError(context) {
          setIsPending(false)
          helpers.toastBetterAuthError(
            context,
            'Erro ao redefinir a senha. Tente novamente mais tarde.',
          )
        },
        onSuccess() {
          setIsPending(false)
          toast.success('Sua senha foi alterada com sucesso.')
          navigate({ to: '/sign-in' })
        },
      },
    )
  }

  return children({ requestChangePassword, isPending })
}
