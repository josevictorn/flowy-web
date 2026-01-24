import { zodResolver } from '@hookform/resolvers/zod'
import { Eclipse } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { requiredEmail } from '@/utils/validationSchemas'
import type { ResetPasswordControllerChildrenProps } from '../../controllers/reset-password/types'

const signUpForm = z.object({
  email: requiredEmail(),
})

type ResetPasswordForm = z.infer<typeof signUpForm>

export function ResetPasswordForm({
  requestResetPassword,
  isPending,
}: ResetPasswordControllerChildrenProps) {
  const {
    register,
    formState: { isSubmitting, errors },
    handleSubmit,
  } = useForm<ResetPasswordForm>({
    resolver: zodResolver(signUpForm),
    mode: 'onChange',
    defaultValues: {
      email: '',
    },
  })

  return (
    <div>
      <div className="flex max-w-87 flex-col justify-center gap-6 mx-4">
        <div className="flex justify-center md:hidden">
          <Eclipse className="size-8" />
        </div>
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-xl font-semibold tracking-tight">
            Redefina sua senha
          </h1>
          <p className="text-muted-foreground text-xs">
            Insira seu e-mail para receber instruções de redefinição de senha.
          </p>
        </div>

        <form
          className="space-y-4"
          onSubmit={handleSubmit(requestResetPassword)}
        >
          <FieldGroup>
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="email">E-mail</FieldLabel>
              <Input
                id="email"
                {...register('email')}
                type="email"
                aria-invalid={!!errors.email}
              />
              {errors.email && <FieldError errors={[errors.email]} />}
            </Field>
          </FieldGroup>

          <Button
            className="w-full"
            type="submit"
            isLoading={isSubmitting || isPending}
            disabled={isSubmitting || isPending}
          >
            Redefinir senha
          </Button>
        </form>
      </div>
    </div>
  )
}
