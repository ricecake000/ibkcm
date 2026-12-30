import { useState } from 'react'
import { Icon } from '../components/SvgSprite'
import { caret, SubHero, useApp } from '../components/shared'
import { criteria, documents, exemption, products, terms } from '../data/products'
import { link, loanPage, productLink, type Route } from '../lib/router'
import { calculate, clamp, limits, rules, type Field, type LoanType, type Repayment } from '../lib/calculator'

function Terms({ type }: { type?: LoanType }) {
  const { t, lang } = useApp()
  const columns = type ? [type] : ['individual', 'group'] as const
  return <div className="ibk-scroll"><table className="ibk-table ibk-table--spec">
    {!type && <thead><tr><th>{t.type}</th><th>{t.navIndividual}</th><th>{t.navGroup}</th></tr></thead>}
    <tbody>{(Object.keys(terms) as (keyof typeof terms)[]).map(key => {
      const [single, group = single] = terms[key]
      return <tr key={key}><th scope="row">{t[key]}</th>
        {columns.map(col => <td key={col}>{(col === 'individual' ? single : group)[lang]}</td>)}</tr>
    })}</tbody>
  </table></div>
}
export function Loans({ page, param }: Route) {
  const { t, lang } = useApp()
  const single = page === 'navIndividual'
  const type = single ? 'individual' : 'group'
  const list = products.filter(p => p.type === type)
  const selected = list.find(p => p.id === param('product')) ?? list[0]
  const section = param('section')
  return <>
    <SubHero title={t[page]} lead={single ? t.subLead : t.groupLead} art={single ? 'art-hero-individual' : 'art-hero-group'}
      tabs={[[t.subChoose, link(page), !section], [t.eligibility, link(page, { section: 'terms' }), section === 'terms'],
      [t.subDocuments, link(page, { section: 'documents' }), section === 'documents'],
      [t.comparison, link('navGroup', { section: 'comparison' }), section === 'comparison']]} />
    <div className="ibk-wrap ibk-section--last">
      <section className="ibk-section">
        <h2 className="ibk-section__title">{t.subChoose}</h2>
        <ul className="ibk-loan-grid">{list.map(p =>
          <li key={p.id}><button className="ibk-loan-card" aria-pressed={p === selected}
            onClick={() => { location.hash = productLink(p); document.getElementById('detail')?.scrollIntoView({ block: 'nearest' }) }}>
            <Icon className="ibk-ico" name={p.icon} /><strong>{p.name[lang]}</strong>
          </button></li>)}</ul>
        <div id="detail" className="ibk-loan-detail" aria-live="polite">
          <div><h3>{selected.name[lang]}</h3><p>{selected.description[lang]}</p>
            <ul>{selected.uses[lang].split(' · ').map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <a className="ibk-pill ibk-pill--solid" href={link('commonCalculator', { type, product: selected.id })}>{t.calculate}</a>
        </div>
      </section>
      <div className="ibk-tables ibk-section" id="terms">
        <section><h2 className="ibk-section__title">{t.subTerms}</h2><Terms type={type} /></section>
        <section><h2 className="ibk-section__title">{t.subCriteria}</h2>
          <ol className="checklist">{criteria(type).map((item, i) => <li key={item.en}>{item[lang]}
            {single && (i === 2 || i === 3) && <small> ({exemption[lang]})</small>}</li>)}</ol>
        </section>
      </div>
      <section className="ibk-section" id="documents">
        <h2 className="ibk-section__title">{t.subDocuments}</h2><p className="ibk-section__lead">{t.applicable}</p>
        <ol className="checklist">{documents.map(d => <li key={d.en}>{d[lang]}</li>)}</ol>
      </section>
      {!single && <section id="comparison" className="ibk-section">
        <h2 className="ibk-section__title">{t.comparison}</h2><Terms />
      </section>}
      <a className="ibk-pill end-link" href={link('navBranches')}>{t.subApply}</a>
    </div>
  </>
}

function Segment<T extends string>({ name, label, items, value, change }: {
  name: string, label: string, items: [T, string][], value: T, change: (key: T) => void
}) {
  return <fieldset className="ibk-field"><legend>{label}</legend>
    <div className="ibk-seg">{items.map(([key, text]) =>
      <label key={key}><input type="radio" name={name} checked={value === key} value={key} onChange={() => change(key)} />{text}</label>)}</div>
  </fieldset>
}
const money = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 })
export function Calculator({ param }: Route) {
  const { t, lang } = useApp()
  const type = param('type') === 'group' ? 'group' : 'individual'
  const product = products.find(p => p.type === type && p.id === param('product'))
  const [repay, setRepay] = useState<Repayment>('monthly')
  const [input, setInput] = useState({ amount: 5_000_000, term: 12, rate: 28, fee: 2 })
  const [draft, edit] = useState<{ key: Field, text: string }>()
  const values = clamp(input, type)
  const result = calculate({ ...values, type, repay })
  const bounds = limits(type)
  const units = { amount: 'MMK', term: t.months, rate: t.annual, fee: t.annual }
  const costs = [
    [t.totalInterest, result.interest], [t.fee, result.feeAmount],
    [t.saving + ' (' + rules[type].saving + '%)', result.saving],
  ] as const
  return <>
    <SubHero title={t.commonCalculator} lead={t.calcLead} art={type === "group" ? "art-hl-amount" : "art-hl-term"} />
    <section className="ibk-section ibk-wrap ibk-section--last">
      {product && <h2 className="ibk-section__title"><a href={productLink(product)}>{product.name[lang]}</a></h2>}
      <div className="ibk-calc">
        <div className="ibk-calc__form">
          <Segment<LoanType> name="type" label={t.type} items={[['individual', t.navIndividual], ['group', t.navGroup]]}
            value={type} change={next => { setInput(clamp(values, next)); location.hash = link('commonCalculator', { type: next }) }} />
          {(Object.keys(bounds) as Field[]).map(key => {
            const id = 'f-' + key
            const unit = units[key]
            const value = values[key]
            const { min, max, step } = bounds[key]
            return <div key={key} className="ibk-field">
              <div className="ibk-field__top"><label htmlFor={id}>{t[key]}</label>
                <span className="ibk-field__num">
                  <input id={id} inputMode={key === 'rate' || key === 'fee' ? 'decimal' : 'numeric'}
                    className={key === 'amount' ? '' : 'is-short'} value={draft?.key === key ? draft.text : money(value)}
                    onFocus={e => {
                      const field = e.currentTarget
                      edit({ key, text: String(value) })
                      // Select after React replaces the comma-formatted display value.
                      requestAnimationFrame(() => { if (document.activeElement === field) field.select() })
                    }}
                    onBlur={() => { edit(undefined); setInput(values) }}
                    onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur() }}
                    onChange={e => {
                      const text = e.target.value.replaceAll(',', '')
                      const valid = key === 'amount' || key === 'term' ? /^\d*$/ : /^\d*\.?\d{0,2}$/
                      if (!valid.test(text)) return
                      const number = Math.min(max, Number(text))
                      edit({ key, text: Number(text) > max ? String(max) : text })
                      setInput({ ...values, [key]: number })
                    }} />{unit}
                </span>
              </div>
              <input aria-label={t[key]} type="range" min={min} max={max} step={step} value={value}
                onChange={e => setInput({ ...values, [key]: Number(e.target.value) })} />
              <div className="ibk-field__range"><span>{money(min)}</span><span>{money(max)}</span></div>
            </div>
          })}
          <Segment<Repayment> name="repay" label={t.repay} items={[['monthly', t.monthly], ['bullet', t.bullet]]} value={repay} change={setRepay} />
        </div>
        <div className="ibk-calc__result" aria-live="polite">
          <p className="ibk-calc__label">{repay === 'monthly' ? t.installment : t.maturity}</p>
          <strong className="ibk-calc__main">{money(result.rows[0].payment)}<small>MMK</small></strong>
          <dl>{costs.map(([label, n]) => <div key={label}><dt>{label}</dt><dd>{money(n)}</dd></div>)}</dl>
          <dl className="ibk-calc__outcomes">
            <div className="ibk-calc__net"><dt>{t.net}</dt><dd>{money(result.net)} <small>MMK</small></dd></div>
            <div><dt>{t.total}</dt><dd>{money(result.total)}</dd></div>
          </dl>
          <a className="ibk-pill" href={link('navBranches')}>{t.commonFinder}</a>
          <p className="ibk-calc__note">{t.estimate}</p>
        </div>
      </div>
      <details className="ibk-schedule">
        <summary>{t.schedule}{caret}</summary>
        <div className="ibk-scroll" tabIndex={0}><table className="ibk-table">
          <thead><tr>{[t.month, t.payment, t.principal, t.interest, t.balance].map(label => <th key={label} className="num">{label}</th>)}</tr></thead>
          <tbody>{result.rows.map(row => <tr key={row.month}>
            {[row.month, row.payment, row.principal, row.interest, row.balance].map((n, i) => <td key={i} className="num">{money(n)}</td>)}
          </tr>)}</tbody>
        </table></div>
      </details>
      <a className="ibk-pill end-link" href={link(loanPage(type), { section: 'terms' })}>{t.eligibility}</a>
    </section>
  </>
}
