import { useState } from 'react'
import { auth } from '@/lib/auth'
import { helpers } from '@/utils'
import type { SignUpBody } from '../../services/types'
import type { SignUpControllerChildrenProps } from './types'

type SignUpControllerProps = ChildrenController<SignUpControllerChildrenProps>

export function SignUpController({ children }: SignUpControllerProps) {
  const [isPending, setIsPending] = useState(false)

  async function requestSignUpEmail({ email, password, name }: SignUpBody) {
    setIsPending(true)
    auth.signUp.email(
      { email, password, name, callbackURL: '/dashboard' },
      {
        onError(context) {
          setIsPending(false)
          helpers.toastBetterAuthError(
            context,
            'Erro ao criar conta. Tente novamente mais tarde.',
          )
        },
        onSuccess() {
          setIsPending(false)
          alert('Sua conta criada com sucesso.')
        },
      },
    )
  }

  return children({ requestSignUpEmail, isPending })
}
