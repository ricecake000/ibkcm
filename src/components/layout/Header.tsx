import { useState } from 'react'
import { useApp } from '../../app/AppContext'
import { names, primary, utilityLinks, menuGroups } from '../../app/navigation'
import { useMenu } from '../../hooks/useMenu'
import { languages } from '../../i18n'
import { link } from '../../lib/router'
import type { Route } from '../../lib/router'
import { Icon } from '../Icon'

export function Language() {
  const { lang, setLang, open } = useApp()
  return (
    <div className="ibk-lang">
      {languages.map((code) => (
        <button
          key={code}
          lang={code}
          aria-pressed={code === lang}
          onClick={() => {
            setLang(code)
            open(null)
          }}
        >
          {names[code]}
        </button>
      ))}
    </div>
  )
}

export function SearchButton() {
  const { t, open } = useApp()
  return (
    <button className="ibk-search ibk-search--trigger" onClick={() => open('search')}>
      {t.search}
      <Icon name="ui-search" />
    </button>
  )
}

export function Utilities() {
  const { t, open } = useApp()
  return (
    <>
      <button className="ibk-util__link" onClick={() => open('fraud')}>
        {t.utilFraud}
      </button>
      {utilityLinks.map(([key, url]) => (
        <a key={key} className="ibk-util__link" href={url}>
          {t[key]}
        </a>
      ))}
    </>
  )
}

export function Menu({ mobile = false }: { mobile?: boolean }) {
  const { lang, t } = useApp()
  return menuGroups(lang).map(([key, items]) => {
    const list = (
      <ul>
        {items.map(([name, url]) => (
          <li key={url}>
            <a href={url}>{name}</a>
          </li>
        ))}
      </ul>
    )
    if (mobile)
      return key === 'services' ? (
        items.map(([name, url]) => (
          <a key={url} href={url}>
            {name}
          </a>
        ))
      ) : (
        <details key={key}>
          <summary>
            {t[key]}
            <Icon className="ibk-caret" name="ui-caret" />
          </summary>
          {list}
        </details>
      )
    return (
      <section key={key}>
        <h3>{key === 'services' ? t[key] : <a href={link(key)}>{t[key]}</a>}</h3>
        {list}
      </section>
    )
  })
}

export function Header({ page }: { page: Route['page'] }) {
  const { t, open } = useApp()
  const { shown, show, ref } = useMenu()
  const [notice, setNotice] = useState(true)
  return (
    <>
      <button className="ibk-skip" onClick={() => document.getElementById('main')?.focus()}>
        {t.skip}
      </button>
      {page === 'home' && notice && (
        <aside className="ibk-notice">
          <div className="ibk-wrap ibk-wrap--chrome ibk-notice__in">
            <p className="ibk-notice__text">
              <b>{t.noticeTitle}</b> {t.noticeText}{' '}
              <button className="ibk-notice__open" onClick={() => open('fraud')}>
                {t.noticeOpen}
              </button>
            </p>
            <button
              className="ibk-notice__close"
              aria-label={t.close}
              onClick={() => setNotice(false)}
            >
              <Icon name="ui-close" />
            </button>
          </div>
        </aside>
      )}
      <header
        className="ibk-header"
        ref={ref}
        onClick={(e) => {
          if ((e.target as Element).closest('a,.ibk-util')) show(false)
        }}
      >
        <div className="ibk-wrap ibk-wrap--chrome ibk-header__in">
          <a className="ibk-logo" aria-label={t.hero1Eyebrow + ' ' + t.home} href={link('home')}>
            <Icon name="ibk-logo" />
          </a>
          <div className="ibk-header__right">
            <div className="ibk-util">
              <Utilities />
              <Language />
              <SearchButton />
            </div>
            <nav className="ibk-gnb">
              {primary.map((key) => (
                <a key={key} href={link(key)} aria-current={page === key ? 'page' : undefined}>
                  {t[key]}
                </a>
              ))}
              <button
                className="ibk-gnb__all"
                aria-expanded={shown}
                aria-controls="mega"
                onClick={() => show(!shown)}
              >
                {t.navAll}
                <Icon className="ibk-caret" name="ui-caret" />
              </button>
            </nav>
          </div>
          <button className="ibk-burger" aria-label={t.navAll} onClick={() => open('drawer')}>
            <Icon name="ui-menu" />
          </button>
        </div>
        <div className="ibk-mega" hidden={!shown} id="mega">
          <div className="ibk-wrap ibk-wrap--chrome ibk-mega__in">
            <h2 className="ibk-mega__title">{t.navAll}</h2>
            <button className="ibk-mega__close" aria-label={t.close} onClick={() => show(false)}>
              <Icon name="ui-close" />
            </button>
            <div className="ibk-mega__cols">
              <Menu />
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
