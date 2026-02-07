import type {
  CreateOrganizationBody,
  SendInviteBody,
} from '../../services/types'

export type OnboardingStep = 'organization' | 'invites'

export interface OnboardingControllerChildrenProps {
  currentStep: OnboardingStep
  isPending: boolean
  handleOrganizationSubmit: (data: CreateOrganizationBody) => Promise<void>
  handleInvitesSubmit: (data: SendInviteBody[]) => Promise<void>
  handleSkipInvites: () => void
  handleBack: () => void
  validateOrganizationSlug: (slug: string) => Promise<boolean | undefined>
}
