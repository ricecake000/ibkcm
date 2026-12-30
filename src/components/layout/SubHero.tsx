import { useApp } from '../../app/AppContext'
import { link } from '../../lib/router'
import { Icon } from '../Icon'
import type { SymbolId } from '../svgManifest'

type HeroProps = { title: string; lead: string; art: SymbolId; tabs?: [string, string, boolean?][] }
export function SubHero({ title, lead, art, tabs }: HeroProps) {
  const { t } = useApp()
  return (
    <>
      <nav className="ibk-crumb ibk-wrap ibk-wrap--chrome">
        <ol>
          <li>
            <a href={link('home')}>{t.home}</a>
          </li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>
      <div className="ibk-subhero">
        <div className="ibk-wrap ibk-subhero__in">
          <div className="ibk-subhero__text">
            <h1 className="ibk-subhero__title">{title}</h1>
            <p className="ibk-subhero__lead">{lead}</p>
          </div>
          <Icon className="ibk-subhero__art" name={art} />
        </div>
      </div>
      {tabs && (
        <nav className="ibk-subtabs ibk-wrap">
          <ul>
            {tabs.map(([label, url, active]) => (
              <li key={url}>
                <a href={url} aria-current={active ? 'page' : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}
