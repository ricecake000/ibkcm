import { useState } from 'react'
import { useApp } from '../../app/AppContext'
import { SubHero } from '../../components/layout/SubHero'
import { findProduct } from '../../data/products'
import {
  calculate,
  clamp,
  limits,
  rules,
  type LoanType,
  type Repayment,
  type Field,
} from '../../domain/loans/calculator'
import { initialValues } from '../../domain/loans/rules'
import { money } from '../../lib/format'
import { link, loanPage, productLink, navigate, type Route } from '../../lib/router'
import { CalculatorField } from './CalculatorField'
import { RepaymentSchedule } from './RepaymentSchedule'

function Segment<T extends string>({
  name,
  label,
  items,
  value,
  change,
}: {
  name: string
  label: string
  items: [T, string][]
  value: T
  change: (key: T) => void
}) {
  return (
    <fieldset className="ibk-field">
      <legend>{label}</legend>
      <div className="ibk-seg">
        {items.map(([key, text]) => (
          <label key={key}>
            <input
              type="radio"
              name={name}
              checked={value === key}
              value={key}
              onChange={() => change(key)}
            />
            {text}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function CalculatorPage({ param }: Route) {
  const { t, lang } = useApp()
  const type = param('type') === 'group' ? 'group' : 'individual'
  const product = findProduct(param('product'))
  const [repay, setRepay] = useState<Repayment>('monthly')
  const [input, setInput] = useState(() => initialValues(type))

  const values = clamp(input, type)
  const result = calculate({ ...values, type, repay })
  const bounds = limits(type)
  const units = { amount: 'MMK', term: t.months, rate: t.annual, fee: t.annual }
  const costs = [
    [t.totalInterest, result.interest],
    [t.fee, result.feeAmount],
    [t.saving + ' (' + rules[type].saving + '%)', result.saving],
  ] as const
  return (
    <>
      <SubHero
        title={t.commonCalculator}
        lead={t.calcLead}
        art={type === 'group' ? 'art-hl-amount' : 'art-hl-term'}
      />
      <section className="ibk-section ibk-wrap ibk-section--last">
        {product?.type === type && (
          <h2 className="ibk-section__title">
            <a href={productLink(product)}>{product.name[lang]}</a>
          </h2>
        )}
        <div className="ibk-calc">
          <div className="ibk-calc__form">
            <Segment<LoanType>
              name="type"
              label={t.type}
              items={[
                ['individual', t.navIndividual],
                ['group', t.navGroup],
              ]}
              value={type}
              change={(next) => {
                setInput(clamp(values, next))
                navigate(link('commonCalculator', { type: next }))
              }}
            />
            {(Object.keys(bounds) as Field[]).map((key) => (
              <CalculatorField
                key={key}
                field={key}
                unit={units[key]}
                value={values[key]}
                bounds={bounds[key]}
                change={(value) => setInput({ ...values, [key]: value })}
              />
            ))}
            <Segment<Repayment>
              name="repay"
              label={t.repay}
              items={[
                ['monthly', t.monthly],
                ['bullet', t.bullet],
              ]}
              value={repay}
              change={setRepay}
            />
          </div>
          <div className="ibk-calc__result" aria-live="polite">
            <p className="ibk-calc__label">{repay === 'monthly' ? t.installment : t.maturity}</p>
            <strong className="ibk-calc__main">
              {money(result.rows[0].payment)}
              <small>MMK</small>
            </strong>
            <dl>
              {costs.map(([label, n]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{money(n)}</dd>
                </div>
              ))}
            </dl>
            <dl className="ibk-calc__outcomes">
              <div className="ibk-calc__net">
                <dt>{t.net}</dt>
                <dd>
                  {money(result.net)} <small>MMK</small>
                </dd>
              </div>
              <div>
                <dt>{t.total}</dt>
                <dd>{money(result.total)}</dd>
              </div>
            </dl>
            <a className="ibk-pill" href={link('navBranches')}>
              {t.commonFinder}
            </a>
            <p className="ibk-calc__note">{t.estimate}</p>
          </div>
        </div>
        <RepaymentSchedule rows={result.rows} />
        <a className="ibk-pill end-link" href={link(loanPage(type), { section: 'terms' })}>
          {t.eligibility}
        </a>
      </section>
    </>
  )
}
