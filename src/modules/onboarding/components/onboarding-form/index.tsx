import { ArrowLeft, Eclipse } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { OnboardingControllerChildrenProps } from '../../controllers/onboarding/types'
import { InvitesStep } from '../invites-step'
import { OrganizationStep } from '../organization-step'

export function OnboardingForm({
  currentStep,
  isPending,
  handleOrganizationSubmit,
  handleInvitesSubmit,
  handleSkipInvites,
  handleBack,
  validateOrganizationSlug,
}: OnboardingControllerChildrenProps) {
  const progress = currentStep === 'organization' ? 50 : 100

  return (
    <div className="flex min-h-screen flex-col">
      <div className="w-full h-1 bg-muted">
        <div
          className="h-full bg-primary transition-all duration-300 ease-in-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {currentStep === 'invites' && (
        <div className="absolute top-4 left-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBack}
            disabled={isPending}
          >
            <ArrowLeft className="size-4" />
            <span className="sr-only">Voltar</span>
          </Button>
        </div>
      )}

      <div className="flex flex-1 items-center justify-center">
        <div className="flex max-w-96 flex-col justify-center gap-6 mx-4 w-full">
          <div className="flex justify-center md:hidden">
            <Eclipse className="size-8" />
          </div>

          <div className="flex flex-col gap-2 text-center">
            <h1 className="text-xl font-semibold tracking-tight">
              {currentStep === 'organization'
                ? 'Crie sua organização'
                : 'Convide sua equipe'}
            </h1>
            <p className="text-muted-foreground text-xs">
              {currentStep === 'organization'
                ? 'Vamos começar criando sua organização'
                : 'Adicione membros à sua organização'}
            </p>
          </div>

          {currentStep === 'organization' ? (
            <OrganizationStep
              onSubmit={handleOrganizationSubmit}
              isLoading={isPending}
              validateOrganizationSlug={validateOrganizationSlug}
            />
          ) : (
            <InvitesStep
              onSubmit={handleInvitesSubmit}
              onSkip={handleSkipInvites}
              isLoading={isPending}
            />
          )}
        </div>
      </div>
    </div>
  )
}
