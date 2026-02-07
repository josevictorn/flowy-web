import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { toast } from 'sonner'
import { auth } from '@/lib/auth'
import { helpers } from '@/utils'
import type {
  CreateOrganizationBody,
  SendInviteBody,
} from '../../services/types'
import type { OnboardingControllerChildrenProps, OnboardingStep } from './types'

type OnboardingControllerProps =
  ChildrenController<OnboardingControllerChildrenProps>

export function OnboardingController({ children }: OnboardingControllerProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('organization')
  const [isPending, setIsPending] = useState(false)

  const navigate = useNavigate()

  async function handleOrganizationSubmit(data: CreateOrganizationBody) {
    setIsPending(true)

    auth.organization.create(data, {
      onError(context) {
        setIsPending(false)
        helpers.toastBetterAuthError(
          context,
          'Erro ao criar a organização. Tente novamente mais tarde.',
        )
      },
      onSuccess: async (response) => {
        await auth.organization.setActive({
          organizationId: response.data.id,
          organizationSlug: response.data.slug,
        })
        setIsPending(false)
        toast.success('Organização criada com sucesso.')
        setCurrentStep('invites')
      },
    })
  }

  async function validateOrganizationSlug(slug: string) {
    const { data } = await auth.organization.checkSlug({
      slug,
    })

    return data?.status
  }

  async function handleInvitesSubmit(data: SendInviteBody[]): Promise<void> {
    setIsPending(true)
    Promise.all(
      data.map((invite) =>
        auth.organization.inviteMember(invite, {
          onError(context) {
            helpers.toastBetterAuthError(
              context,
              'Falha ao enviar convite. Tente novamente mais tarde.',
            )
          },
          onSuccess: () => {
            toast.success(`Convite enviado para ${invite.email}`)
          },
        }),
      ),
    )
      .then(() => {
        navigate({ to: '/dashboard' })
      })
      .finally(() => {
        setIsPending(false)
      })
  }

  function handleSkipInvites(): void {
    navigate({ to: '/dashboard' })
  }

  function handleBack(): void {
    setCurrentStep('organization')
  }

  return children({
    currentStep,
    isPending,
    handleOrganizationSubmit,
    handleInvitesSubmit,
    handleSkipInvites,
    handleBack,
    validateOrganizationSlug,
  })
}
