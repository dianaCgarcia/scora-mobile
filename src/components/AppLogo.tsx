import LogoComplete from '../assets/logos/logo-light-complete.svg'
import LogoWordmark from '../assets/logos/logo-light.svg'

const WORDMARK_RATIO = 848 / 251

type AppLogoProps = {
  variant?: 'wordmark' | 'complete'
  height?: number
}

export function AppLogo({ variant = 'wordmark', height = 28 }: AppLogoProps) {
  if (variant === 'complete') {
    // El SVG es un lienzo de 1024 con mucho margen: se recorta al dibujo.
    return (
      <LogoComplete
        width={height * (740 / 540)}
        height={height}
        viewBox="142 230 740 540"
        accessibilityLabel="Scora"
      />
    )
  }

  return (
    <LogoWordmark
      width={height * WORDMARK_RATIO}
      height={height}
      accessibilityLabel="Scora"
    />
  )
}
