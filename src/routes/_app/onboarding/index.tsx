import { createFileRoute } from '@tanstack/react-router'
import { OnboardingForm } from '@/modules/onboarding/components/onboarding-form'
import { OnboardingController } from '@/modules/onboarding/controllers/onboarding'

export const Route = createFileRoute('/_app/onboarding/')({
  component: Onboarding,
})

function Onboarding() {
  return (
    <OnboardingController>
      {(props) => <OnboardingForm {...props} />}
    </OnboardingController>
  )
}
