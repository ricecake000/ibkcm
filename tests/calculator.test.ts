import { expect, test } from 'vitest'
import { calculate } from '../src/domain/loans/calculator'
const scenarios = [
  ['individual', 10_000_000, 300_000, 965_060],
  ['group', 15_000_000, 750_000, 1_447_590],
] as const
for (const [type, amount, saving, payment] of scenarios) {
  test.each(['monthly', 'bullet'] as const)(type + ' %s', (repay) => {
    const r = calculate({ type, amount, term: 12, rate: 28, fee: 2, repay })
    expect(r.saving).toBe(saving)
    expect(r.feeAmount).toBe(amount * 0.02)
    expect(r.net).toBe(amount - saving - amount * 0.02)
    expect(r.rows.reduce((n, x) => n + x.principal, 0)).toBe(amount)
    expect(r.rows.reduce((n, x) => n + x.payment, 0)).toBe(r.total)
    expect(r.rows.at(-1)?.balance).toBe(0)
    if (repay === 'bullet') {
      expect(r.rows).toHaveLength(1)
      expect(r.rows[0]).toMatchObject({
        month: 12,
        payment: amount * 1.28,
        interest: (amount * 28) / 100,
      })
    } else {
      expect(r.rows).toHaveLength(12)
      expect(r.rows[0].payment).toBe(payment)
      let balance = amount
      for (const [idx, row] of r.rows.entries()) {
        expect(row.month).toBe(idx + 1)
        expect(row.interest).toBe(Math.round((balance * 28) / 1200))
        balance -= row.principal
        expect(row.balance).toBe(balance)
      }
    }
  })
  test(type + ' six-month deductions and maturity', () => {
    const result = calculate({ type, amount, term: 6, rate: 15, fee: 1.5, repay: 'bullet' })
    expect(result).toMatchObject({
      saving,
      feeAmount: (amount * 75) / 10000,
      interest: (amount * 75) / 1000,
    })
    expect(result.rows[0]).toMatchObject({ month: 6, payment: (amount * 1075) / 1000 })
  })
  test(type + ' limits and zero interest', () => {
    const common = { type, repay: 'monthly' } as const
    const term = type === 'group' ? 12 : 24
    const max = calculate({ ...common, amount: 99e6, term: 99, rate: 100, fee: 7 })
    expect(max.rows).toHaveLength(term)
    expect(max).toEqual(calculate({ ...common, amount, term, rate: 28, fee: 2 }))
    const low = calculate({ ...common, amount: 0, term: 1, rate: -1, fee: -1 })
    expect(low).toMatchObject({ interest: 0, total: 100000, feeAmount: 0 })
    expect(low.rows).toHaveLength(4)
    expect(low.rows[0].payment).toBe(25000)
  })
}
