import { createFileRoute } from '@tanstack/react-router'
import { Mail } from 'lucide-react'
import { RequestContainerBetterAuth } from '@/components/request-container-better-auth/request-container-better-auth'
import { Button } from '@/components/ui/button'
import { AcceptInviteController } from '@/modules/onboarding/controllers/accept-invite'

export const Route = createFileRoute('/_app/accept-invitation/$inviteId/')({
  component: AcceptInvite,
})

function AcceptInvite() {
  return (
    <AcceptInviteController>
      {({ getInviteDetails, acceptInvite, rejectInvite, isPending }) => (
        <RequestContainerBetterAuth requests={[getInviteDetails]}>
          {([invite]) => (
            <div className="h-screen flex flex-1 items-center justify-center">
              <div className="flex max-w-96 flex-col justify-center gap-6 mx-4 w-full">
                <div className="flex justify-center">
                  <Mail className="size-12" />
                </div>

                <div className="flex flex-col gap-2 text-center">
                  <h1 className="text- font-semibold tracking-tight">
                    {invite?.inviterEmail} convidou você para participar da
                    organização {invite?.organizationName} na Flowy.
                  </h1>
                  <p className="text-muted-foreground text-xs">
                    Ao aceitar este convite, você terá acesso aos recursos e
                    projetos compartilhados pela organização.
                  </p>
                </div>

                <div className="flex gap-2 flex-col">
                  <Button
                    type="button"
                    className="w-full"
                    disabled={isPending}
                    onClick={acceptInvite}
                  >
                    Aceitar convite
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={rejectInvite}
                    disabled={isPending}
                    className="w-full"
                  >
                    Rejeitar convite
                  </Button>
                </div>
              </div>
            </div>
          )}
        </RequestContainerBetterAuth>
      )}
    </AcceptInviteController>
  )
}
