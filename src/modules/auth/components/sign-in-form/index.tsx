import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from '@tanstack/react-router'
import { Eclipse } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  requiredEmail,
  requiredPasswordMinLength,
} from '@/utils/validationSchemas'
import type { SignInControllerChildrenProps } from '../../controllers/sign-in/types'

const signInForm = z.object({
  email: requiredEmail(),
  password: requiredPasswordMinLength(),
})

type SignInForm = z.infer<typeof signInForm>

export function SignInForm({
  requestLogin,
  isPending,
}: SignInControllerChildrenProps) {
  const {
    register,
    formState: { isSubmitting, errors },
    handleSubmit,
  } = useForm<SignInForm>({
    resolver: zodResolver(signInForm),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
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
            Bem vindo de volta!
          </h1>
          <p className="text-muted-foreground text-xs">
            Insira suas credenciais abaixo para acessar sua conta.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit(requestLogin)}>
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

          <FieldGroup>
            <Field data-invalid={!!errors.password}>
              <div className="flex items-center">
                <FieldLabel htmlFor="password">Senha</FieldLabel>
                <Link
                  to="/reset-password"
                  className="ml-auto text-xs text-primary underline-offset-4 hover:underline"
                >
                  Esqueceu sua senha?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                {...register('password')}
                aria-invalid={!!errors.password}
              />
              {errors.password && <FieldError errors={[errors.password]} />}
            </Field>
          </FieldGroup>

          <Button
            className="w-full"
            type="submit"
            disabled={isSubmitting || isPending}
            isLoading={isSubmitting || isPending}
          >
            Fazer login
          </Button>

          <Button
            className="w-full"
            type="button"
            variant="outline"
            disabled={isSubmitting || isPending}
            asChild
          >
            <Link to="/sign-up">Ainda não tem uma conta? Cadastre-se</Link>
          </Button>
        </form>

        <FieldDescription className="px-6 text-center">
          Ao continuar, você concorda com nossos{' '}
          <Link to="/sign-in">Termos de Serviço</Link> e{' '}
          <Link to="/sign-in">Política de Privacidade</Link>.
        </FieldDescription>
      </div>
    </div>
  )
}
