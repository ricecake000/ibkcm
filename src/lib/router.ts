import { useSyncExternalStore } from 'react'
import type { LoanType } from './calculator'
import type { Key } from '../data/labels'

export const pages = {
  home: '/', navIndividual: '/products/individual-loan', navGroup: '/products/group-loan',
  commonCalculator: '/calculator', aml: '/aml-cft', navBranches: '/branches',
  navAbout: '/about', archive: '/activities', navCareers: '/careers', utilContact: '/contact',
} as const satisfies Partial<Record<Key, string>>
export type Page = keyof typeof pages
export type Query = {
  product?: string, type?: LoanType, section?: 'terms' | 'documents' | 'comparison',
  tab?: 'history' | 'heritage' | 'ceo', category?: string, article?: string, doc?: string, office?: string
}
export function link(page: Page, params: Query = {}) {
  const query = new URLSearchParams(params).toString()
  return '#' + pages[page] + (query ? '?' + query : '')
}
export const loanPage = (type: LoanType) => type === 'individual' ? 'navIndividual' : 'navGroup'
export const productLink = ({ type, id }: { type: LoanType, id: string }) => link(loanPage(type), { product: id })

function subscribe(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}
export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => location.hash)
  const [path, search] = hash.slice(1).split('?')
  const page = (Object.keys(pages) as Page[]).find(key => pages[key] === path) ?? 'home'
  const query = new URLSearchParams(search)
  return { page, hash, param: (name: keyof Query) => query.get(name) }
}
export type Route = ReturnType<typeof useRoute>
