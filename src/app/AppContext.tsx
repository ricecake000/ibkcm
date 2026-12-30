import { createContext, useContext } from 'react'
import { i18n, type Lang } from '../i18n'

export type Overlay = 'drawer' | 'fraud' | 'privacy' | 'search' | null
export const Context = createContext<{
  lang: Lang
  setLang: (lang: Lang) => void
  open: (overlay: Overlay) => void
} | null>(null)
export function useApp() {
  const context = useContext(Context)
  if (!context) throw new Error('useApp must be used within an App provider')
  return { ...context, t: i18n[context.lang] }
}
