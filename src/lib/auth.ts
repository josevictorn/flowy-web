import { organizationClient } from 'better-auth/client/plugins'
import { createAuthClient } from 'better-auth/react'
import { env } from '@/env'

export const auth = createAuthClient({
  baseURL: env.VITE_API_URL,
  plugins: [organizationClient()],
})
