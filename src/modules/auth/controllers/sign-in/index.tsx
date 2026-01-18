import { auth } from '@/lib/auth'
import { Route } from '@/routes/_auth/sign-in'
import type { SignInForm } from '../../services/types'
import type { SignInControllerChildrenProps } from './types'

type SignInControllerProps = ChildrenController<SignInControllerChildrenProps>

export function SignInController({ children }: SignInControllerProps) {
  const { redirect } = Route.useSearch()

  async function requestLogin({ email, password }: SignInForm) {
    auth.signIn.email(
      { email, password, callbackURL: redirect || '/' },
      {
        onError(context) {
          if (context.error.message) {
            alert(context.error.message)
          } else {
            alert('Erro ao fazer login. Tente novamente.')
          }
        },
      },
    )
  }

  return children({ requestLogin })
}
