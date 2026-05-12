export type Locale = 'es' | 'en'

export interface ServiceData {
  slug: string
  icon: string
  titleKey: string
  descriptionKey: string
  fullDescriptionKey: string
  includesKeys: string[]
  valueAddedKey?: string
}

export interface TranslationDictionary {
  [key: string]: string | TranslationDictionary
}
