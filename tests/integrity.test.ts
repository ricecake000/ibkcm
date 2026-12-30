import { expect, test } from 'vitest'
import { i18n, languages, mergeLabels, labels, type Key } from '../src/i18n'
import { products, terms, documents, criteria, exemption } from '../src/data/products'
import { branches, regions, office } from '../src/data/branches'
import { entries, categories } from '../src/data/aml'
import { articles, boards } from '../src/data/articles'
import { jobs } from '../src/data/jobs'
import * as company from '../src/data/company'
import { mallTiles, featuredSlides } from '../src/pages/home/homeContent'
import { svgMarkup, symbolBoxes } from '../src/components/svgManifest'

test('complete translations, including nested content', () => {
  expect(languages).toEqual(['en', 'ko', 'my'])
  expect(() => mergeLabels(labels, labels)).toThrow(/duplicate/i)
  function check(data: unknown) {
    if (!data || typeof data !== 'object') return
    if (languages.some((l) => l in data)) {
      for (const l of languages) expect(data).toHaveProperty(l, expect.stringMatching(/\S/))
    } else Object.values(data).forEach(check)
  }
  check([
    labels,
    products,
    terms,
    documents,
    exemption,
    criteria('individual'),
    criteria('group'),
    branches,
    regions,
    entries,
    categories,
    articles,
    boards,
    jobs,
    company,
  ])
  for (const lang of languages) {
    expect(Object.keys(i18n[lang])).toEqual(Object.keys(labels))
    for (const k of Object.keys(labels) as Key[]) expect(i18n[lang][k]).toBe(labels[k][lang])
    expect(i18n[lang].policy).not.toMatch(/Google Fonts/i)
  }
})
test('stable IDs and directory data', () => {
  const ids = (items: readonly { id: string }[], expected: string) =>
    expect(items.map((x) => x.id).sort()).toEqual(expected.split(' ').sort())
  ids(
    products,
    'agriculture enterprise staff grocery fishery foreign housing university regular agriculture-all extra health education'
  )
  ids(
    branches,
    'head-office bogale hinthada kyaiklat labutta maubin mawlamyinegyun myaungmya nyaungdon pathein pyapon bago minhla okpho myitkyina mohnyin mogaung waingmaw hpa-an chauk magway minbu ngape salin yenangyaung chanayethazan kyaukpadaung kyaukse lawksawk nansang taunggyi insein'
  )
  ids(articles, 'lending holiday documents orientation schedule identity budget fishery fees')
  ids(
    entries,
    'aml-2026 order-4 aml-rules aml-2014 cft-rules cft-law cdd pep risk 1267 1718 photos guide-24 guide-25 strategy'
  )
  ids(jobs, 'loan-officer-individual loan-officer-group risk-officer')
  expect(products.filter((p) => p.type === 'individual')).toHaveLength(8)
  expect(products.filter((p) => p.type === 'group')).toHaveLength(5)
  for (const p of products) expect(p.uses).toHaveLength(3)
  expect(mallTiles).toHaveLength(9)
  expect(featuredSlides).toHaveLength(3)
  for (const { product } of [...mallTiles, ...featuredSlides])
    expect(products.map((p) => p.id)).toContain(product)
  expect(office.phoneDial).toBe('+959883004290')
  expect(office.phone.replaceAll(' ', '')).toBe(office.phoneDial)
  expect(new Set(branches.map((b) => b.phone)).size).toBe(32)
  expect(branches.find((b) => b.id === 'pathein')?.address.en).toContain('၂၃၃')
  expect(branches.find((b) => b.id === 'salin')?.address.en).toContain('၂၅')
  expect(
    Object.keys(categories).map((c) => entries.filter((d) => d.category === c).length)
  ).toEqual([7, 2, 2, 3, 1])
})
test('sprite IDs, view boxes and references', () => {
  const tags = svgMarkup.match(/<symbol\b[^>]*>/g) ?? []
  expect(tags).toHaveLength(59)
  const boxes = tags.map((tag) => [
    /\bid="([^"]+)"/.exec(tag)?.[1],
    /viewBox="([^"]+)"/.exec(tag)?.[1],
  ])
  expect(boxes.sort()).toEqual(Object.entries(symbolBoxes).sort())
  for (const [, id] of svgMarkup.matchAll(/<use\b[^>]*href="#([^"]+)"/g))
    expect(Object.hasOwn(symbolBoxes, id)).toBe(true)
  const ids = new Set(Array.from(svgMarkup.matchAll(/\bid="([^"]+)"/g), (m) => m[1]))
  for (const [, id] of svgMarkup.matchAll(/url\(#([^)]+)\)/g)) expect(ids.has(id)).toBe(true)
})
test('source and shell are free of prohibited strings', () => {
  const files = import.meta.glob(['../src/**/*', '../index.html'], {
    query: '?raw',
    eager: true,
    import: 'default',
  })
  expect(files).toHaveProperty(['../index.html'])
  expect(files).toHaveProperty(['../src/main.tsx'])
  const prohibited =
    /fonts\.(?:googleapis|gstatic)\.com|immfimm|im-mfi|iM Microfinance|iM Bank|iM Financial|DGB|NetScriper|Kim Deok|Lorem ipsum|stree-free|approcah/i
  for (const [name, text] of Object.entries(files)) expect(text, name).not.toMatch(prohibited)
})
