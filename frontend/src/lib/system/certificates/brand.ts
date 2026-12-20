import type { CertificateColors, CertificateLanguage } from './design'

/**
 * Everything on a certificate that belongs to this academy rather than to the
 * design. It is the only certificate file that differs between academies.
 */
export const certificateBrand = {
  website: 'zadacademiq.com',
  /** Set in the centre of the seal. */
  sealText: 'زاد',
  /** The language most of the academy's students read. */
  language: 'en' as CertificateLanguage,
  /** One version for light backgrounds, one for dark. The gold logo serves both. */
  logo: {
    onLight: '/certificate-assets/logo.png',
    onDark: '/certificate-assets/logo.png',
  },
  palette: 'midnight',
} as const

/** The academy's own colours come first; the rest are alternatives. */
export const PALETTES: { key: string; colors: CertificateColors }[] = [
  { key: 'midnight', colors: { paper: '#FFFFFF', ink: '#14233C', primary: '#0B1F3A', accent: '#C9A24B' } },
  { key: 'evergreen', colors: { paper: '#FFFFFF', ink: '#12302A', primary: '#0E5A44', accent: '#C9A24B' } },
  { key: 'lapis', colors: { paper: '#FBFCFF', ink: '#1B2340', primary: '#23408E', accent: '#DDB65C' } },
  { key: 'garnet', colors: { paper: '#FFFDFB', ink: '#33191F', primary: '#6A1F33', accent: '#D3A36E' } },
  { key: 'turquoise', colors: { paper: '#FCFEFE', ink: '#12343A', primary: '#0B5C66', accent: '#E2B457' } },
  { key: 'graphite', colors: { paper: '#FFFFFF', ink: '#26292E', primary: '#2C3138', accent: '#AEB6C0' } },
]
