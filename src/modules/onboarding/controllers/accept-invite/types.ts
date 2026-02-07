import type { AcceptInviteResponse } from '../../services/types'

export interface AcceptInviteControllerChildrenProps {
  acceptInvite: () => Promise<void>
  rejectInvite: () => Promise<void>
  getInviteDetails: () => Promise<AcceptInviteResponse | undefined>
  isPending: boolean
}
