import type { ErrorContext } from 'better-auth/react'
import { toast } from 'sonner'
import { constants } from '.'

export function getBetterAuthErrorMessage(
  code: string,
  fallback?: string,
): string {
  return (
    constants.betterAuthErrorMap[code] ??
    fallback ??
    'Ocorreu um erro inesperado. Tente novamente.'
  )
}

export function toastBetterAuthError(
  context: ErrorContext,
  fallback = 'Erro inesperado. Tente novamente mais tarde.',
) {
  const { code, message } = context.error

  const errorMessage = message
    ? getBetterAuthErrorMessage(code, message)
    : fallback
  toast.error(errorMessage)
}
