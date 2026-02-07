import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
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
import { requiredString } from '@/utils/validationSchemas'

const organizationStepSchema = z.object({
  name: requiredString(),
  slug: z
    .string()
    .min(1, 'Slug é obrigatório')
    .regex(
      /^[a-z0-9-]+$/,
      'Slug deve conter apenas letras minúsculas, números e hífens',
    ),
})

type OrganizationStepForm = z.infer<typeof organizationStepSchema>

interface OrganizationStepProps {
  onSubmit: (data: OrganizationStepForm) => Promise<void>
  isLoading: boolean
  validateOrganizationSlug: (slug: string) => Promise<boolean | undefined>
}

export function OrganizationStep({
  onSubmit,
  isLoading,
  validateOrganizationSlug,
}: OrganizationStepProps) {
  const {
    register,
    formState: { errors },
    handleSubmit,
    watch,
    setValue,
    setError,
    clearErrors,
  } = useForm<OrganizationStepForm>({
    resolver: zodResolver(organizationStepSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      slug: '',
    },
  })

  const name = watch('name')
  const slug = watch('slug')

  useEffect(() => {
    if (name) {
      const generatedSlug = name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036F]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
      setValue('slug', generatedSlug, { shouldValidate: true })
    }
  }, [name, setValue])

  useEffect(() => {
    let ignore = false

    if (!slug || errors.slug) {
      return
    }

    const validate = async () => {
      const isValid = await validateOrganizationSlug(slug)

      if (!ignore) {
        if (isValid) {
          clearErrors('slug')
        } else {
          setError('slug', {
            type: 'manual',
            message: 'Este slug já está em uso',
          })
        }
      }
    }

    const timer = setTimeout(validate, 500)

    return () => {
      ignore = true
      clearTimeout(timer)
    }
  }, [slug, errors, setError, clearErrors, validateOrganizationSlug])

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="name">Nome da Organização</FieldLabel>
          <Input
            id="name"
            {...register('name')}
            aria-invalid={!!errors.name}
            placeholder="Acme Inc"
            disabled={isLoading}
          />
          {errors.name && <FieldError errors={[errors.name]} />}
        </Field>
      </FieldGroup>

      <FieldGroup>
        <Field data-invalid={!!errors.slug}>
          <FieldLabel htmlFor="slug">URL da Organização</FieldLabel>
          <Input
            id="slug"
            {...register('slug')}
            aria-invalid={!!errors.slug}
            placeholder="acme-inc"
            disabled={isLoading}
          />
          {errors.slug && <FieldError errors={[errors.slug]} />}
          <p className="text-muted-foreground text-xs mt-1">
            flowy.app/{watch('slug') || 'sua-organizacao'}
          </p>
        </Field>
      </FieldGroup>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Criando...' : 'Continuar'}
      </Button>
    </form>
  )
}
