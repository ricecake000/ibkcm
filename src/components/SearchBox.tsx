import { Icon } from './Icon'

export function SearchBox({
  value,
  change,
  label,
}: {
  value: string
  change: (value: string) => void
  label: string
}) {
  return (
    <label className="ibk-search ibk-search--field">
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(e) => change(e.target.value)}
      />
      <span>
        <Icon name="ui-search" />
      </span>
    </label>
  )
}
