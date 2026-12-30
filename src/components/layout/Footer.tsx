import { useApp } from '../../app/AppContext'
import { globalLinks, affiliateLinks, type SiteLinks } from '../../app/navigation'
import { office } from '../../data/branches'
import { useMenu } from '../../hooks/useMenu'
import { link } from '../../lib/router'
import { Icon } from '../Icon'

function Sites({ title, items }: { title: string; items: SiteLinks }) {
  const { t } = useApp()
  const { ref, show, shown } = useMenu()
  return (
    <div className="ibk-site" ref={ref}>
      <button aria-expanded={shown} onClick={() => show(!shown)}>
        {title}
        <Icon className="ibk-caret" name="ui-caret" />
      </button>
      <ul hidden={!shown}>
        {items.map(([key, url]) => (
          <li key={key}>
            <a href={url} onClick={() => show(false)}>
              {t[key]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const { t, lang, open } = useApp()
  return (
    <footer className="ibk-footer">
      <div className="ibk-wrap ibk-wrap--chrome ibk-footer__in">
        <div>
          <ul className="ibk-footer__links">
            <li>
              <button onClick={() => open('privacy')}>{t.privacy}</button>
            </li>
            <li>
              <button onClick={() => open('fraud')}>{t.utilFraud}</button>
            </li>
            <li>
              <a href={link('aml')}>{t.amlPolicy}</a>
            </li>
            <li>
              <a href={link('navBranches')}>{t.utilNetwork}</a>
            </li>
            <li>
              <a href={link('utilContact')}>{t.utilContact}</a>
            </li>
          </ul>
          <address>
            {office.address[lang]}
            <br />
            {office.name[lang]} <a href={'tel:' + office.phoneDial}>{office.phone}</a> ·{' '}
            {office.hours[lang]} · <a href={'mailto:' + office.email}>{office.email}</a>
          </address>
          <p className="ibk-footer__copy">
            {t.copyright}
            <br />
            {t.demo}
          </p>
        </div>
        <div className="ibk-footer__sites">
          <Sites title={t.global} items={globalLinks} />
          <Sites title={t.affiliates} items={affiliateLinks} />
        </div>
      </div>
    </footer>
  )
}
