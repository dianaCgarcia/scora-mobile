import type { ComponentProps } from 'react'
import type { MaterialIcons } from '@expo/vector-icons'

import type { DetailFieldType } from '../../types/models'

export const fieldTypes: {
  value: DetailFieldType
  icon: ComponentProps<typeof MaterialIcons>['name']
}[] = [
  { value: 'STRING', icon: 'short-text' },
  { value: 'MULTI_STRING', icon: 'label-outline' },
  { value: 'NUMBER', icon: 'tag' },
  { value: 'YEAR', icon: 'calendar-today' },
]
