import { useMemo, useSyncExternalStore, type MouseEvent } from 'react'
import type { ProductId, Product } from '../data/products'
import type { LoanType } from '../domain/loans/rules'
import type { Key } from '../i18n'

export const pages = {
  home: '/',
  navIndividual: '/products/individual-loan',
  navGroup: '/products/group-loan',
  commonCalculator: '/calculator',
  aml: '/aml-cft',
  navBranches: '/branches',
  navAbout: '/about',
  archive: '/activities',
  navCareers: '/careers',
  utilContact: '/contact',
} as const satisfies Partial<Record<Key, string>>
export type Page = keyof typeof pages
export type Query = {
  product?: ProductId
  type?: LoanType
  section?: 'terms' | 'documents' | 'comparison'
  tab?: 'history' | 'heritage' | 'ceo'
  category?: string
  article?: string
  doc?: string
  office?: string
}

export function link(page: Page, params: Query = {}) {
  const query = new URLSearchParams(params).toString()
  return '#' + pages[page] + (query ? '?' + query : '')
}

export const loanPage = (type: LoanType) => (type === 'individual' ? 'navIndividual' : 'navGroup')

export const productLink = ({ type, id }: Pick<Product, 'type' | 'id'>) =>
  link(loanPage(type), { product: id })

export function parseRoute(hash: string) {
  const fragment = hash.replace(/^#/, '')
  const separator = fragment.indexOf('?')
  const path = (separator < 0 ? fragment : fragment.slice(0, separator)) || '/'
  const query = new URLSearchParams(separator < 0 ? '' : fragment.slice(separator + 1))
  const page: Page | 'notFound' =
    (Object.keys(pages) as Page[]).find((key) => pages[key] === path) ?? 'notFound'
  return { page, hash, param: (name: keyof Query) => query.get(name) }
}

export type Route = ReturnType<typeof parseRoute>

const subscribers = new Set<() => void>()
const session = Date.now()

type HistoryEntry = { session: number; hash: string; originHash?: string }

function currentEntry() {
  const entry: HistoryEntry | undefined = window.history.state?.ibkRoute
  return entry?.session === session && entry.hash === window.location.hash ? entry : undefined
}

function syncLocation() {
  // A native hash change and a traversal can both fire popstate and hashchange.
  // Never infer a predecessor from the last hash we happened to observe.
  if (!currentEntry()) {
    const ibkRoute = { session, hash: window.location.hash }
    window.history.replaceState({ ...window.history.state, ibkRoute }, '')
  }
  subscribers.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  if (!subscribers.size) {
    syncLocation()
    window.addEventListener('hashchange', syncLocation)
    window.addEventListener('popstate', syncLocation)
  }
  subscribers.add(listener)
  return () => {
    subscribers.delete(listener)
    if (!subscribers.size) {
      window.removeEventListener('hashchange', syncLocation)
      window.removeEventListener('popstate', syncLocation)
    }
  }
}

export function navigate(hash: string, options?: { replace?: boolean }) {
  const { history, location } = window
  if (options?.replace) {
    history.replaceState({ ...history.state, ibkRoute: { session, hash } }, '', hash)
  } else {
    if (hash === location.hash) return
    const ibkRoute = { session, hash, originHash: currentEntry()?.hash }
    history.pushState({ ibkRoute }, '', hash)
  }
  syncLocation()
}

export function followHashLink(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return
  event.preventDefault()
  navigate(event.currentTarget.hash)
}

export function closeModalRoute(fallbackHash: string) {
  if (currentEntry()?.originHash === fallbackHash) window.history.back()
  else navigate(fallbackHash, { replace: true })
}

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  return useMemo(() => parseRoute(hash), [hash])
}
