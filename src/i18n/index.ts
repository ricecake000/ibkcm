import { common } from './common'
import { company } from './company'
import { directory } from './directory'
import { forms } from './forms'
import { home } from './home'
import { loans } from './loans'
import { navigation } from './navigation'
import type { Lang, Localized } from './types'

export { languages, tr, type Lang, type Localized } from './types'

type Module = Record<string, Localized>
type ModuleKeys<T> = T extends Module ? keyof T : never

export function mergeLabels<T extends Module[]>(...modules: T) {
  const merged: Module = Object.create(null)
  for (const domain of modules) {
    for (const [key, value] of Object.entries(domain)) {
      if (Object.hasOwn(merged, key)) throw new Error('Duplicate translation key: ' + key)
      merged[key] = value
    }
  }
  return merged as Record<ModuleKeys<T[number]>, Localized>
}

export const labels = mergeLabels(common, navigation, home, loans, directory, company, forms)
export type Key = keyof typeof labels
function dictionary(lang: Lang) {
  return Object.fromEntries(
    Object.entries(labels).map(([key, value]) => [key, value[lang]])
  ) as Record<Key, string>
}

export const i18n = { en: dictionary('en'), ko: dictionary('ko'), my: dictionary('my') }
