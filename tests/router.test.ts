import { expect, test } from 'vitest'
import { parseRoute, link, pages, type Page } from '../src/lib/router'
import { findBranch } from '../src/data/branches'
import { toAsciiDigits, isValidPhone } from '../src/lib/format'
import { searchSite } from '../src/lib/search'

test('hash routes and parameters', () => {
  for (const hash of ['', '#', '#/']) expect(parseRoute(hash).page).toBe('home')
  for (const page of Object.keys(pages) as Page[]) expect(parseRoute(link(page)).page).toBe(page)
  expect(parseRoute('#/calculator').page).toBe('commonCalculator')
  expect(parseRoute('#/missing?article=fees').page).toBe('notFound')
  const route = parseRoute('#/branches?office=Head%20Office')
  expect(route.page).toBe('navBranches')
  expect(route.param('office')).toBe('Head Office')
  for (const q of ['pathein', 'Pathein']) expect(findBranch(q)?.id).toBe('pathein')
})
test('phone formats and multilingual search', () => {
  expect(toAsciiDigits('၀၁၂၃၄၅၆၇၈၉')).toBe('0123456789')
  for (const n of ['+95 (9) 8830-04.290', '၀၉၉၁၂၃၄၅၆၇၈']) expect(isValidPhone(n)).toBe(true)
  for (const n of ['123456', '1234567890123456', '09a1234567', '123+4567'])
    expect(isValidPhone(n)).toBe(false)
  expect(searchSite('၀၉၈၈၀၉၂၁၄၈၇', 'my').map((r) => r.url)).toEqual(['#/branches?office=pathein'])
  const url = 'https://main.un.org/securitycouncil/en/sanctions/1267/press-releases'
  expect(searchSite('1267', 'en')).toContainEqual(expect.objectContaining({ external: true, url }))
  for (const query of ['Seeds · Fertiliser', '종자 · 비료'])
    expect(searchSite(query, 'en')[0]?.url).toBe('#/products/individual-loan?product=agriculture')
})
