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
import type { SignInControllerChildrenProps } from '../../controllers/sign-in/types'

const signUpForm = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'este campo é obrigatório')
    .and(z.email('email inválido').or(z.literal(''))),
  password: z
    .string()
    .min(6, { message: 'A senha deve ter no mínimo 6 caracteres' }),
})

type SignInForm = z.infer<typeof signUpForm>

export function SignInForm({ requestLogin }: SignInControllerChildrenProps) {
  const {
    register,
    formState: { isSubmitting },
    getFieldState,
    handleSubmit,
  } = useForm<SignInForm>({
    resolver: zodResolver(signUpForm),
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
            <Field data-invalid={getFieldState('email').invalid}>
              <FieldLabel htmlFor="email">E-mail</FieldLabel>
              <Input
                id="email"
                {...register('email')}
                aria-invalid={getFieldState('email').invalid}
              />
              {getFieldState('email').invalid && (
                <FieldError errors={[getFieldState('email').error]} />
              )}
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field data-invalid={getFieldState('password').invalid}>
              <div className="flex items-center">
                <FieldLabel htmlFor="password">Senha</FieldLabel>
                <Link
                  to="/sign-in"
                  className="ml-auto text-xs text-primary underline-offset-4 hover:underline"
                >
                  Esqueceu sua senha?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                {...register('password')}
                aria-invalid={getFieldState('password').invalid}
              />
              {getFieldState('password').invalid && (
                <FieldError errors={[getFieldState('password').error]} />
              )}
            </Field>
          </FieldGroup>

          <Button className="w-full" type="submit" disabled={isSubmitting}>
            Fazer login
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
