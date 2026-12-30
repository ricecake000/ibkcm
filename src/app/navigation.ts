import { products } from '../data/products'
import { i18n, type Lang, type Key } from '../i18n'
import { link, productLink, type Page } from '../lib/router'

export const names = { en: 'EN', ko: '한국어', my: 'ဗမာ' }
export const primary = [
  'navIndividual',
  'navGroup',
  'aml',
  'navBranches',
  'navCareers',
  'navAbout',
] as const

const globalBank = 'https://www.ibk.co.kr'
type Links = [string, string][]

export type SiteLinks = [Key, string][]
export const globalLinks: SiteLinks = [
  ['korea', globalBank],
  ['indonesia', 'https://www.ibk.co.id/'],
]

export const affiliateLinks: SiteLinks = [
  ['capital', 'https://www.ibkc.co.kr/'],
  ['securities', 'https://www.ibks.com/'],
]

export const utilityLinks: SiteLinks = [
  ['utilNetwork', link('navBranches')],
  ['utilContact', link('utilContact')],
  ['utilGlobal', globalBank],
]

export function menuGroups(lang: Lang) {
  const t = i18n[lang]
  const groups: [Page | 'services', Links][] = [
    [
      'navIndividual',
      products.filter((p) => p.type === 'individual').map((p) => [p.name[lang], productLink(p)]),
    ],
    [
      'navGroup',
      products.filter((p) => p.type === 'group').map((p) => [p.name[lang], productLink(p)]),
    ],
    [
      'services',
      [
        [t.commonCalculator, link('commonCalculator')],
        [t.navBranches, link('navBranches')],
        [t.aml, link('aml')],
        [t.archive, link('archive')],
        [t.utilContact, link('utilContact')],
      ],
    ],
    [
      'navAbout',
      [
        [t.history, link('navAbout')],
        [t.heritage, link('navAbout', { tab: 'heritage' })],
        [t.ceo, link('navAbout', { tab: 'ceo' })],
        [t.navCareers, link('navCareers')],
      ],
    ],
  ]
  return groups
}
