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
import { requiredPasswordMinLength } from '@/utils/validationSchemas'
import type { ChangePasswordControllerChildrenProps } from '../../controllers/change-password/types'

const changePasswordForm = z
  .object({
    newPassword: requiredPasswordMinLength(),
    passwordConfirm: requiredPasswordMinLength(),
  })
  .refine(
    ({ newPassword, passwordConfirm }) => newPassword === passwordConfirm,
    {
      message: 'As senhas não conferem',
      path: ['passwordConfirm'],
    },
  )

type ChangePasswordForm = z.infer<typeof changePasswordForm>
export function ChangePasswordForm({
  requestChangePassword,
  isPending,
}: ChangePasswordControllerChildrenProps) {
  const {
    register,
    formState: { isSubmitting, errors },
    handleSubmit,
  } = useForm<ChangePasswordForm>({
    resolver: zodResolver(changePasswordForm),
    mode: 'onChange',
    defaultValues: {
      newPassword: '',
      passwordConfirm: '',
    },
  })

  return (
    <div>
      <div className="flex md:min-w-87 flex-col justify-center gap-6 mx-4">
        <div className="flex justify-center md:hidden">
          <Eclipse className="size-8" />
        </div>
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-xl font-semibold tracking-tight">
            Redefina sua senha
          </h1>
          <p className="text-muted-foreground text-xs">
            Insira uma nova senha abaixo para redefinir sua senha.
          </p>
        </div>

        <form
          className="space-y-4"
          onSubmit={handleSubmit(requestChangePassword)}
        >
          <FieldGroup>
            <Field data-invalid={!!errors.newPassword}>
              <FieldLabel htmlFor="newPassword">Nova senha</FieldLabel>
              <Input
                id="newPassword"
                type="password"
                {...register('newPassword')}
                aria-invalid={!!errors.newPassword}
              />
              {errors.newPassword && (
                <FieldError errors={[errors.newPassword]} />
              )}
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field data-invalid={!!errors.passwordConfirm}>
              <FieldLabel htmlFor="passwordConfirm">
                Confirme a nova senha
              </FieldLabel>
              <Input
                id="passwordConfirm"
                type="password"
                {...register('passwordConfirm')}
                aria-invalid={!!errors.passwordConfirm}
              />
              {errors.passwordConfirm && (
                <FieldError errors={[errors.passwordConfirm]} />
              )}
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
