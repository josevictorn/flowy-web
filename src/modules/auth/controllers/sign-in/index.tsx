import { useState } from 'react'
import { auth } from '@/lib/auth'
import { Route } from '@/routes/_auth/sign-in'
import { helpers } from '@/utils'
import type { SignInForm } from '../../services/types'
import type { SignInControllerChildrenProps } from './types'

type SignInControllerProps = ChildrenController<SignInControllerChildrenProps>

export function SignInController({ children }: SignInControllerProps) {
  const { redirect } = Route.useSearch()

  const [isPending, setIsPending] = useState(false)

  async function requestLogin({ email, password }: SignInForm) {
    setIsPending(true)
    auth.signIn.email(
      { email, password, callbackURL: redirect || '/' },
      {
        onError(context) {
          setIsPending(false)
          helpers.toastBetterAuthError(
            context,
            'Erro ao fazer login. Tente novamente mais tarde.',
          )
        },
        onSuccess() {
          setIsPending(false)
        },
      },
    )
  }

  return children({ requestLogin, isPending })
}
