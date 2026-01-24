export interface ChangePasswordControllerChildrenProps {
  requestChangePassword: (data: { newPassword: string }) => Promise<void>
  isPending: boolean
}
