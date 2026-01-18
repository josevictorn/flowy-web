import { auth } from '@/lib/auth'
import type { SignUpBody } from '../../services/types'
import type { SignUpControllerChildrenProps } from './types'

type SignUpControllerProps = ChildrenController<SignUpControllerChildrenProps>

export function SignUpController({ children }: SignUpControllerProps) {
  async function requestSignUpEmail({ email, password, name }: SignUpBody) {
    auth.signUp.email(
      { email, password, name, callbackURL: '/dashboard' },
      {
        onError(context) {
          if (context.error.message) {
            alert(context.error.message)
          } else {
            alert('Erro ao criar conta. Tente novamente.')
          }
        },
      },
    )
  }

  return children({ requestSignUpEmail })
}
