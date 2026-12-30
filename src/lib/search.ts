import { categories, entries, type AmlEntry } from '../data/aml'
import { articles, boards, type Article } from '../data/articles'
import { branches, regions, type Branch } from '../data/branches'
import { products } from '../data/products'
import { i18n, languages, type Lang, type Localized } from '../i18n'
import { toAsciiDigits } from './format'
import { link, productLink } from './router'

export function normalizeSearch(value: string) {
  return toAsciiDigits(value)
    .toLowerCase()
    .replace(/[\s()+.–-]/g, '')
}

function matches(query: string, ...fields: (string | Localized)[]) {
  const needle = normalizeSearch(query)
  return fields.some((field) =>
    (typeof field === 'string' ? [field] : Object.values(field)).some((v) =>
      normalizeSearch(v).includes(needle)
    )
  )
}

export const officeMatch = (q: string, b: Branch) =>
  matches(q, b.name, regions[b.region], b.phone, b.address)
export const entryMatch = (q: string, d: AmlEntry) =>
  matches(q, d.title, categories[d.category], d.id, d.kind === 'summary' ? d.summary : '')
export const articleMatch = (q: string, a: Article) =>
  matches(q, a.title, a.body, boards[a.category], a.date)

export type SearchResult = { group: string; label: string; url: string; external?: boolean }

export function searchSite(query: string, lang: Lang): SearchResult[] {
  const t = i18n[lang]
  return [
    ...products
      .filter((p) =>
        matches(
          query,
          p.name,
          ...languages.map((lang) => p.uses.map((use) => use[lang]).join(' · ')),
          p.description,
          p.type,
          p.type === 'individual' ? t.navIndividual : t.navGroup
        )
      )
      .map((p) => ({ group: t.cardMall, label: p.name[lang], url: productLink(p) })),
    ...branches
      .filter((b) => officeMatch(query, b))
      .map((b) => ({
        group: t.navBranches,
        label: b.name[lang] + ' · ' + regions[b.region][lang],
        url: link('navBranches', { office: b.id }),
      })),
    ...entries
      .filter((d) => entryMatch(query, d))
      .map((d) => ({
        group: t.aml,
        label: d.title[lang],
        url: d.kind === 'external' ? d.url : link('aml', { doc: d.id }),
        external: d.kind === 'external',
      })),
    ...articles
      .filter((a) => articleMatch(query, a))
      .map((a) => ({
        group: boards[a.category][lang],
        label: a.title[lang],
        url: link('archive', { article: a.id }),
      })),
  ]
}
