export const rules = {
  individual: { amount: 10_000_000, term: 24, saving: 3 },
  group: { amount: 15_000_000, term: 12, saving: 5 },
}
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

export function clamp(values: Values, type: LoanType): Values {
  const bounds = limits(type)
  function read(key: Field) {
    const { min, max } = bounds[key]
    const value = Math.max(min, Math.min(max, values[key])) || min
    return key === 'amount' || key === 'term' ? Math.round(value) : value
  }
  return { amount: read('amount'), term: read('term'), rate: read('rate'), fee: read('fee') }
}

export function calculate(input: Values & { type: LoanType, repay: Repayment }) {
  const { type, repay } = input
  const { amount, term, rate, fee } = clamp(input, type)
  const i = rate / 1200
  const rows = []
  if (repay === 'bullet') {
    const interest = Math.round(amount * rate * term / 1200)
    rows.push({ month: term, payment: amount + interest, principal: amount, interest, balance: 0 })
  } else {
    const payment = Math.round(i ? amount * i / -Math.expm1(-term * Math.log1p(i)) : amount / term)
    let balance = amount
    for (let month = 1; month <= term; month++) {
      const interest = Math.round(balance * rate / 1200)
      // Pay off any whole-kyat rounding difference in the final installment.
      const principal = month === term ? balance : payment - interest
      balance -= principal
      rows.push({ month, payment: principal + interest, principal, interest, balance })
    }
  }
  const interest = rows.reduce((sum, row) => sum + row.interest, 0)
  const feeAmount = Math.round(amount * fee * term / 1200)
  const saving = Math.round(amount * rules[type].saving / 100)
  return { rows, interest, feeAmount, saving, net: amount - feeAmount - saving, total: amount + interest }
}
