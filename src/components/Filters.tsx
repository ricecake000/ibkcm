import { useApp } from '../app/AppContext'
import type { Localized } from '../i18n'

export function Filters({
  options,
  active,
  select,
  counts,
}: {
  options: Record<string, Localized>
  active: string
  select: (key: string) => void
  counts?: string[]
}) {
  const { t, lang } = useApp()
  return (
    <div className="ibk-filter__pills">
      {['', ...Object.keys(options)].map((key) => (
        <button key={key} aria-pressed={active === key} onClick={() => select(key)}>
          {key ? options[key][lang] : t.all}
          {counts && ' (' + (key ? counts.filter((k) => k === key).length : counts.length) + ')'}
        </button>
      ))}
    </div>
  )
}
