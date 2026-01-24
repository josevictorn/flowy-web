import type { SignUpBody } from '../../services/types'

export interface SignUpControllerChildrenProps {
  requestSignUpEmail: (data: SignUpBody) => Promise<void>
  isPending: boolean
}
