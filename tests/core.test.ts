/// <reference types="vite/client" />
import { expect, test } from 'vitest'
import { calculate } from '../src/lib/calculator'
import { i18n, languages } from '../src/data/labels'
import { products, criteria, terms, documents } from '../src/data/products'
import { branches, regions } from '../src/data/branches'
import { entries, categories } from '../src/data/aml'
import { articles } from '../src/data/articles'
import { jobs } from '../src/data/jobs'
import * as about from '../src/data/company'

const scenarios = [
  ['individual', 10_000_000, 300_000, 965_060],
  ['group', 15_000_000, 750_000, 1_447_590],
] as const
for (const [type, amount, saving, payment] of scenarios) {
  test.each(['monthly', 'bullet'] as const)(type + ' %s', repay => {
    const r = calculate({ type, amount, term: 12, rate: 28, fee: 2, repay })
    expect(r.saving).toBe(saving)
    expect(r.feeAmount).toBe(amount * 0.02)
    expect(r.net).toBe(amount - saving - amount * 0.02)
    expect(r.rows.reduce((n, x) => n + x.principal, 0)).toBe(amount)
    expect(r.rows.reduce((n, x) => n + x.payment, 0)).toBe(r.total)
    expect(r.rows.at(-1)?.balance).toBe(0)
    if (repay === 'bullet') {
      expect(r.rows).toHaveLength(1)
      expect(r.rows[0]).toMatchObject({ month: 12, payment: amount * 1.28, interest: amount * 28 / 100 })
    } else {
      expect(r.rows).toHaveLength(12)
      expect(r.rows[0].payment).toBe(payment)
      let balance = amount
      for (const row of r.rows) {
        expect(row.interest).toBe(Math.round(balance * 28 / 1200))
        balance -= row.principal
        expect(row.balance).toBe(balance)
      }
    }
  })
  test(type + ' six-month deductions and maturity', () => {
    const result = calculate({ type, amount, term: 6, rate: 15, fee: 1.5, repay: 'bullet' })
    expect(result).toMatchObject({ saving, feeAmount: amount * 75 / 10000, interest: amount * 75 / 1000 })
    expect(result.rows[0]).toMatchObject({ month: 6, payment: amount * 1075 / 1000 })
  })
  test(type + ' limits and zero interest', () => {
    const common = { type, repay: 'monthly' } as const
    const term = type === 'group' ? 12 : 24
    expect(calculate({ ...common, amount: 99e6, term: 99, rate: 100, fee: 7 }))
      .toEqual(calculate({ ...common, amount, term, rate: 28, fee: 2 }))
    const low = calculate({ ...common, amount: 0, term: 1, rate: -1, fee: -1 })
    expect(low).toMatchObject({ interest: 0, total: 100000, feeAmount: 0 })
    expect(low.rows).toHaveLength(4)
    expect(low.rows[0].payment).toBe(25000)
  })
}

test.each(languages)('complete %s translations', lang => {
  expect(Object.keys(i18n[lang])).toEqual(Object.keys(i18n.en))
  for (const text of Object.values(i18n[lang])) expect(text.trim()).not.toBe('')
  function check(data: unknown) {
    if (!data || typeof data !== 'object') return
    if ('en' in data) expect(data).toHaveProperty(lang, expect.stringMatching(/\S/))
    else Object.values(data).forEach(check)
  }
  check([products, terms, documents, criteria('group'), criteria('individual'), branches, regions, entries, categories, articles, jobs, about])
})

test('catalog and office integrity', () => {
  expect(products.filter(p => p.type === 'individual')).toHaveLength(8)
  expect(products.filter(p => p.type === 'group')).toHaveLength(5)
  expect(new Set(products.map(p => p.id)).size).toBe(13)
  expect(branches).toHaveLength(32)
  expect(new Set(branches.map(b => b.phone)).size).toBe(32)
  expect(branches.find(b => b.name.en === 'Pathein')?.address.en).toContain('၂၃၃')
  expect(branches.find(b => b.name.en === 'Salin')?.address.en).toContain('၂၅')
  expect(entries).toHaveLength(15)
  expect(Object.keys(categories).map(c => entries.filter(d => d.category === c).length)).toEqual([7, 2, 2, 3, 1])
  expect(articles).toHaveLength(9)
})

test('source and shell are free of prohibited strings', () => {
  const files = import.meta.glob(['../src/**/*', '../index.html'], { query: '?raw', eager: true, import: 'default' })
  expect(files).toHaveProperty(['../index.html'])
  expect(files['../index.html']).not.toMatch(/fonts\.(?:googleapis|gstatic)\.com/i)
  expect(files).toHaveProperty(['../src/main.tsx'])
  const prohibited = /immfimm|im-mfi|iM Microfinance|iM Bank|iM Financial|DGB|NetScriper|Kim Deok|Lorem ipsum|stree-free|approcah/i
  for (const [name, text] of Object.entries(files)) expect(text, name).not.toMatch(prohibited)
})
