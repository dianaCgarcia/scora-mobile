import { colors, radius } from '.'

export const button = {
  heights: {
    small: 48,
    medium: 56,
  },

  horizontalPadding: {
    small: 12,
    medium: 24,
  },

  iconSizes: {
    small: 24,
    medium: 20,
  },

  shadows: {
    primary: {
      shadowColor: colors.primary,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 6,
    },

    secondary: {
      shadowColor: colors.secondary,
      shadowOffset: {
        width: 0,
        height: 6,
      },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 4,
    },
  },

  radius: {
    pill: radius.full,
    rounded: radius.lg,
  },
} as const