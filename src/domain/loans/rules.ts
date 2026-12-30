export const rules = {
  individual: { amount: 10_000_000, term: 24, saving: 3 },
  group: { amount: 15_000_000, term: 12, saving: 5 },
} as const
export type LoanType = keyof typeof rules
export type Repayment = 'monthly' | 'bullet'
export function limits(type: LoanType) {
  return {
    amount: { min: 100_000, max: rules[type].amount, step: 100_000 },
    term: { min: 4, max: rules[type].term, step: 1 },
    rate: { min: 0, max: 28, step: 0.5 },
    fee: { min: 0, max: 2, step: 0.1 },
  }
}

export type Field = keyof ReturnType<typeof limits>
export type Values = Record<Field, number>

export function initialValues(type: LoanType): Values {
  const { rate, fee } = limits(type)
  return { amount: 5_000_000, term: 12, rate: rate.max, fee: fee.max }
}
