import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { toast } from 'sonner'
import { auth } from '@/lib/auth'
import { Route } from '@/routes/_app/accept-invitation/$inviteId'
import { helpers } from '@/utils'
import type { AcceptInviteControllerChildrenProps } from './types'

type AcceptInviteControllerProps =
  ChildrenController<AcceptInviteControllerChildrenProps>

export function AcceptInviteController({
  children,
}: AcceptInviteControllerProps) {
  const { inviteId } = Route.useParams()
  const navigate = useNavigate()

  const [isPending, setIsPending] = useState(false)

  async function acceptInvite() {
    setIsPending(true)

    await auth.organization.acceptInvitation(
      { invitationId: inviteId },
      {
        onError(context) {
          setIsPending(false)
          helpers.toastBetterAuthError(
            context,
            'Erro ao aceitar o convite. Tente novamente mais tarde.',
          )
        },
        onSuccess: async (context) => {
          const organizationId = context.data.invitation.organizationId

          await auth.organization.setActive({
            organizationId,
          })

          toast.success('Convite aceito com sucesso.')
          navigate({ to: '/dashboard' })
        },
      },
    )
  }

  async function rejectInvite() {
    setIsPending(true)

    await auth.organization.rejectInvitation(
      { invitationId: inviteId },
      {
        onError(context) {
          setIsPending(false)
          helpers.toastBetterAuthError(
            context,
            'Erro ao rejeitar o convite. Tente novamente mais tarde.',
          )
        },
        onSuccess: () => {
          navigate({ to: '/dashboard' })
          toast.success('Convite rejeitado com sucesso.')
        },
      },
    )
  }

  async function getInviteDetails() {
    const { data } = await auth.organization.getInvitation(
      {
        query: {
          id: inviteId,
        },
      },
      {
        onError(context) {
          helpers.toastBetterAuthError(
            context,
            'Erro ao obter detalhes do convite. Tente novamente mais tarde.',
          )
        },
      },
    )

    return data
  }

  return children({ acceptInvite, rejectInvite, getInviteDetails, isPending })
}
