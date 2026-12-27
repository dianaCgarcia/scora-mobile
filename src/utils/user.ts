import type { UserSummary } from '../types/models'

export function getDisplayName(user: UserSummary): string {
  return user.username ?? user.email?.split('@')[0] ?? ''
}
