import { useState } from 'react'
import { useApp } from '../../app/AppContext'
import type { Field, limits } from '../../domain/loans/rules'
import { money } from '../../lib/format'

type FieldProps = {
  field: Field
  unit: string
  value: number
  bounds: ReturnType<typeof limits>[Field]
  change: (value: number) => void
}

export function CalculatorField({ field: key, unit, value, bounds, change }: FieldProps) {
  const { t } = useApp()
  const [draft, edit] = useState<string>()
  const id = 'f-' + key

  const { min, max, step } = bounds
  return (
    <div className="ibk-field">
      <div className="ibk-field__top">
        <label htmlFor={id}>{t[key]}</label>
        <span className="ibk-field__num">
          <input
            id={id}
            inputMode={key === 'rate' || key === 'fee' ? 'decimal' : 'numeric'}
            className={key === 'amount' ? '' : 'is-short'}
            value={draft ?? money(value)}
            onFocus={(e) => {
              const field = e.currentTarget
              edit(String(value))
              // Select after React replaces the comma-formatted display value.
              requestAnimationFrame(() => {
                if (document.activeElement === field) field.select()
              })
            }}
            onBlur={() => {
              edit(undefined)
              change(value)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur()
            }}
            onChange={(e) => {
              const text = e.target.value.replaceAll(',', '')
              const valid = key === 'amount' || key === 'term' ? /^\d*$/ : /^\d*\.?\d{0,2}$/
              if (!valid.test(text)) return
              const number = Math.min(max, Number(text))
              edit(Number(text) > max ? String(max) : text)
              change(number)
            }}
          />
          {unit}
        </span>
      </div>
      <input
        aria-label={t[key]}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => change(Number(e.target.value))}
      />
      <div className="ibk-field__range">
        <span>{money(min)}</span>
        <span>{money(max)}</span>
      </div>
    </div>
  )
}
