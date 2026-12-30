import { useLayoutEffect, useRef } from 'react'
import { i18n, type Lang } from '../i18n'
import type { Route } from '../lib/router'

let koreanFonts: Promise<unknown> | undefined

function scrollTarget(route: Route) {
  const section = route.param('section')
  if (route.page === 'navBranches' && route.param('office')) return 'office'
  if (route.page === 'navIndividual' || route.page === 'navGroup') {
    if (route.param('product')) return 'detail'
    if (section && ['terms', 'comparison', 'documents'].includes(section)) return section
  }
  return null
}

export function useNavigationEffects(route: Route, lang: Lang) {
  const previous = useRef<Route | undefined>(undefined)
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    if (lang === 'ko') {
      koreanFonts ??= import('@fontsource-variable/noto-sans-kr').catch(() => {
        // Keep the system fallback and allow a retry on the next switch to Korean.
        koreanFonts = undefined
      })
    }
  }, [lang])
  useLayoutEffect(() => {
    document.title = i18n[lang][route.page] + ' | ' + i18n[lang].hero1Eyebrow
  }, [lang, route.page])

  useLayoutEffect(() => {
    const last = previous.current
    previous.current = route
    const id = scrollTarget(route)
    const target = id && document.getElementById(id)
    if (target)
      target.scrollIntoView({ block: id === 'office' || id === 'detail' ? 'center' : 'start' })
    else if (id || last?.page !== route.page || last.param('section'))
      window.scrollTo({ top: 0, behavior: 'instant' })
    if (last && last.page !== route.page)
      document.getElementById('main')?.focus({ preventScroll: true })
  }, [route])
}
