import type { ResetPasswordBody } from '../../services/types'

export interface ResetPasswordControllerChildrenProps {
  requestResetPassword: (data: ResetPasswordBody) => Promise<void>
  isPending: boolean
}
