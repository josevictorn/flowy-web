import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Trash2 } from 'lucide-react'
import { useFieldArray, useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { requiredEmail } from '@/utils/validationSchemas'

const inviteSchema = z.object({
  email: requiredEmail(),
  role: z.enum(['admin', 'member']),
})

const invitesStepSchema = z.object({
  invites: z.array(inviteSchema).min(1, 'Adicione pelo menos um convite'),
})

type InvitesStepForm = z.infer<typeof invitesStepSchema>
type InviteForm = z.infer<typeof inviteSchema>

interface InvitesStepProps {
  onSubmit: (data: InviteForm[]) => Promise<void>
  onSkip: () => void
  isLoading: boolean
}

export function InvitesStep({ onSubmit, onSkip, isLoading }: InvitesStepProps) {
  const {
    register,
    formState: { errors },
    handleSubmit,
    control,
    setValue,
  } = useForm<InvitesStepForm>({
    resolver: zodResolver(invitesStepSchema),
    mode: 'onChange',
    defaultValues: {
      invites: [{ email: '', role: 'member' }],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'invites',
  })

  const handleFormSubmit = (data: InvitesStepForm) => {
    onSubmit(data.invites)
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2 items-start">
            <FieldGroup className="flex-1">
              <Field data-invalid={!!errors.invites?.[index]?.email}>
                {index === 0 && (
                  <FieldLabel htmlFor={`invites.${index}.email`}>
                    E-mail
                  </FieldLabel>
                )}
                <Input
                  id={`invites.${index}.email`}
                  {...register(`invites.${index}.email`)}
                  type="email"
                  aria-invalid={!!errors.invites?.[index]?.email}
                  placeholder="colega@exemplo.com"
                  disabled={isLoading}
                />
                {errors.invites?.[index]?.email && (
                  <FieldError errors={[errors.invites[index].email]} />
                )}
              </Field>
            </FieldGroup>

            <FieldGroup className="w-32">
              <Field data-invalid={!!errors.invites?.[index]?.role}>
                {index === 0 && (
                  <FieldLabel htmlFor={`invites.${index}.role`}>
                    Função
                  </FieldLabel>
                )}
                <Select
                  defaultValue="member"
                  onValueChange={(value) =>
                    setValue(
                      `invites.${index}.role`,
                      value as 'admin' | 'member',
                    )
                  }
                  disabled={isLoading}
                >
                  <SelectTrigger id={`invites.${index}.role`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="member">Membro</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
                {errors.invites?.[index]?.role && (
                  <FieldError errors={[errors.invites[index].role]} />
                )}
              </Field>
            </FieldGroup>

            {fields.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => remove(index)}
                disabled={isLoading}
                className={index === 0 ? 'mt-6' : ''}
              >
                <Trash2 className="size-4" />
                <span className="sr-only">Remover convite</span>
              </Button>
            )}
          </div>
        ))}
      </div>

      <Button
        type="button"
        variant="ghost"
        className="w-full justify-start"
        onClick={() => append({ email: '', role: 'member' })}
        disabled={isLoading}
      >
        <Plus className="size-4 mr-2" />
        Adicionar Outro
      </Button>

      <Separator />

      <div className="flex flex-col gap-2 mt-8">
        <Button
          type="button"
          variant="outline"
          onClick={onSkip}
          disabled={isLoading}
        >
          Pular por enquanto
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Enviando...' : 'Finalizar'}
        </Button>
      </div>
    </form>
  )
}
