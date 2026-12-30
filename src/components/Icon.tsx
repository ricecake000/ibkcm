import { symbolBoxes, type SymbolId } from './svgManifest'

export function Icon({ name, className }: { name: SymbolId; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox={symbolBoxes[name]}
      preserveAspectRatio={name === 'art-dome' ? 'none' : undefined}
    >
      <use href={`#${name}`} />
    </svg>
  )
}
