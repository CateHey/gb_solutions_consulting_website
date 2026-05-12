import type { Locale } from '@/types'

const dictionaries: Record<Locale, () => Promise<Record<string, string>>> = {
  es: () => import('../../messages/es.json').then((m) => m.default),
  en: () => import('../../messages/en.json').then((m) => m.default),
}

export async function getDictionary(locale: Locale): Promise<Record<string, string>> {
  return dictionaries[locale]()
}

export function t(dict: Record<string, string>, key: string): string {
  return dict[key] ?? key
}
