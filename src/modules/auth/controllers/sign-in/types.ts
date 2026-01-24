import type { SignInForm } from '../../services/types'

export interface SignInControllerChildrenProps {
  requestLogin: ({ email, password }: SignInForm) => Promise<void>
  isPending: boolean
}
