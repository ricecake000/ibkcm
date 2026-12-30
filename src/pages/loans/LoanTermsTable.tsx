import { useApp } from '../../app/AppContext'
import { terms, type TermKey } from '../../data/products'
import type { LoanType } from '../../domain/loans/rules'

export function LoanTermsTable({ type }: { type?: LoanType }) {
  const { t, lang } = useApp()
  const columns = type ? [type] : (['individual', 'group'] as const)
  return (
    <div className="ibk-scroll">
      <table className="ibk-table ibk-table--spec">
        {!type && (
          <thead>
            <tr>
              <th>{t.type}</th>
              <th>{t.navIndividual}</th>
              <th>{t.navGroup}</th>
            </tr>
          </thead>
        )}
        <tbody>
          {(Object.keys(terms) as TermKey[]).map((key) => {
            const { individual, group = individual } = terms[key]
            return (
              <tr key={key}>
                <th scope="row">{t[key]}</th>
                {columns.map((col) => (
                  <td key={col}>{(col === 'individual' ? individual : group)[lang]}</td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
