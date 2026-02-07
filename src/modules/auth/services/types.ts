export interface SignInForm {
  email: string
  password: string
}

export interface Session {
  id: string
  createdAt: Date
  updatedAt: Date
  userId: string
  expiresAt: Date
  token: string
  activeOrganizationId?: string | null
  ipAddress?: string | null | undefined
  userAgent?: string | null | undefined
}

export interface User {
  createdAt: Date
  email: string
  emailVerified: boolean
  id: string
  image: null | string
  name: string
  updatedAt: Date
}

export interface GetSessionResponse {
  session: Session
  user: User
}

export interface SignUpBody {
  email: string
  name: string
  password: string
}

export interface ResetPasswordBody {
  email: string
}

export interface ChangePasswordBody {
  token?: string
  newPassword: string
}
