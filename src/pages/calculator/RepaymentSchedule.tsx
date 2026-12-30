import { useApp } from '../../app/AppContext'
import { Icon } from '../../components/Icon'
import type { ScheduleRow } from '../../domain/loans/calculator'
import { money } from '../../lib/format'

export function RepaymentSchedule({ rows }: { rows: ScheduleRow[] }) {
  const { t } = useApp()
  return (
    <details className="ibk-schedule">
      <summary>
        {t.schedule}
        <Icon className="ibk-caret" name="ui-caret" />
      </summary>
      <div className="ibk-scroll" tabIndex={0}>
        <table className="ibk-table">
          <thead>
            <tr>
              {[t.month, t.payment, t.principal, t.interest, t.balance].map((label) => (
                <th key={label} className="num">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.month}>
                {[row.month, row.payment, row.principal, row.interest, row.balance].map((n, i) => (
                  <td key={i} className="num">
                    {money(n)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  )
}
