export const CONTACT = {
  phone: '+51977997332',
  phoneDisplay: '(+51) 977 997 332',
  email: 'gb.safetysolutions@gmail.com',
  email2: 'miluska.buelot@gmail.com',
  whatsappUrl: 'https://wa.me/51977997332?text=Hola%2C%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n%20sobre%20sus%20servicios%20de%20SST',
} as const

export const LOCALES = ['es', 'en'] as const
export const DEFAULT_LOCALE = 'es' as const

export const NAV_LINKS = [
  { key: 'nav.home', href: '#hero' },
  { key: 'nav.about', href: '#nosotros' },
  { key: 'nav.services', href: '#servicios' },
  { key: 'nav.clients', href: '#clientes' },
  { key: 'nav.contact', href: '#contacto' },
] as const

export const STATS = [
  { value: 6, suffix: '+', key: 'stats.clients' },
  { value: 31, suffix: '+', key: 'stats.topics' },
  { value: 10, suffix: '', key: 'stats.services' },
  { value: 3, suffix: '', key: 'stats.modalities' },
] as const
