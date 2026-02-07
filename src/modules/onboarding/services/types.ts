import type { InvitationStatus } from 'better-auth/plugins/organization'

export interface CreateOrganizationBody {
  name: string
  slug: string
}

export interface SendInviteBody {
  email: string
  role: 'admin' | 'member'
}

export type AcceptInviteResponse = NonNullable<
  {
    id: string
    organizationId: string
    email: string
    role: 'member' | 'admin' | 'owner'
    status: InvitationStatus
    inviterId: string
    expiresAt: Date
    createdAt: Date
  } & {
    organizationName: string
    organizationSlug: string
    inviterEmail: string
  }
> | null
