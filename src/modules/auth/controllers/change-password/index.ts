import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { auth } from '@/lib/auth'
import { Route } from '@/routes/_auth/change-password'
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
      alert('Token de redefinição de senha inválido.')
      return
    }

    auth.resetPassword(
      { ...data, token },
      {
        onError(context) {
          setIsPending(false)
          if (context.error.message) {
            alert(context.error.message)
          } else {
            alert('Erro ao alterar a senha. Tente novamente.')
          }
        },
        onSuccess() {
          setIsPending(false)
          alert('Senha foi alterada com sucesso.')
          navigate({ to: '/sign-in' })
        },
      },
    )
  }

  return children({ requestChangePassword, isPending })
}
