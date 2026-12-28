import { useTranslation } from 'react-i18next'

import type { Role } from '../types/models'
import { Badge, type BadgeTone } from './Badge'

const tones: Record<Role, BadgeTone> = {
  OWNER: 'emerald',
  WRITE: 'primary',
  READ: 'neutral',
}

export function RoleBadge({ role }: { role: Role }) {
  const { t } = useTranslation()

  return <Badge label={t(`roles.${role}`)} tone={tones[role]} />
}
