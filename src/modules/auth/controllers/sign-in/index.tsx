import { useState } from 'react'
import { auth } from '@/lib/auth'
import { Route } from '@/routes/_auth/sign-in'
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
          if (context.error.message) {
            alert(context.error.message)
          } else {
            alert('Erro ao fazer login. Tente novamente.')
          }
        },
        onSuccess() {
          setIsPending(false)
        },
      },
    )
  }

  return children({ requestLogin, isPending })
}
