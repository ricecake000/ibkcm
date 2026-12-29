import { useState } from 'react'
import { office } from '../data/branches'
import { labels, languages, type Key } from '../data/labels'
import { products } from '../data/products'
import { link, productLink, type Page } from '../lib/router'
import { Icon } from './SvgSprite'
import { caret, Dialog, Modal, useApp, useMenu } from './shared'

const names = { en: 'EN', ko: '한국어', my: 'ဗမာ' }
const primary = ['navIndividual', 'navGroup', 'aml', 'navBranches', 'navCareers', 'navAbout'] as const
const globalBank = 'https://www.ibk.co.kr'
type Links = [string, string][]
function Language() {
  const { lang, setLang, open } = useApp()
  return <div className="ibk-lang">{languages.map(code => <button key={code} lang={code}
    aria-pressed={code === lang} onClick={() => { setLang(code); open(null) }}>{names[code]}</button>)}</div>
}
function SearchButton() {
  const { t, open } = useApp()
  return <button className="ibk-search search-trigger" onClick={() => open('search')}>
    {t.search}<Icon name="ui-search" />
  </button>
}
function Utilities() {
  const { t, open } = useApp()
  return <>
    <button className="ibk-util__link" onClick={() => open('fraud')}>{t.utilFraud}</button>
    <a className="ibk-util__link" href={link('navBranches')}>{t.utilNetwork}</a>
    <a className="ibk-util__link" href={link('utilContact')}>{t.utilContact}</a>
    <a className="ibk-util__link" href={globalBank}>{t.utilGlobal}</a>
  </>
}
function Menu({ mobile = false }: { mobile?: boolean }) {
  const { lang, t } = useApp()
  const groups: [Page | 'services', Links][] = [
    ['navIndividual', products.filter(p => p.type === 'individual').map(p => [p.name[lang], productLink(p)])],
    ['navGroup', products.filter(p => p.type === 'group').map(p => [p.name[lang], productLink(p)])],
    ['services', [[t.commonCalculator, link('commonCalculator')], [t.quickLocator, link('navBranches')],
    [t.aml, link('aml')], [t.archive, link('archive')], [t.utilContact, link('utilContact')]]],
    ['navAbout', [[t.history, link('navAbout')], [t.heritage, link('navAbout', { tab: 'heritage' })],
    [t.ceo, link('navAbout', { tab: 'ceo' })], [t.navCareers, link('navCareers')]]],
  ]
  return groups.map(([key, items]) => {
    const list = <ul>{items.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
    if (mobile) return key === 'services' ? items.map(([name, url]) => <a key={url} href={url}>{name}</a>) :
      <details key={key}><summary>{t[key]}{caret}</summary>{list}</details>
    return <section key={key}><h3>{key === 'services' ? t[key] : <a href={link(key)}>{t[key]}</a>}</h3>{list}</section>
  })
}
export function Drawer() {
  const { t, open } = useApp()
  const close = () => open(null)
  return <Dialog drawer title={t.navAll} close={close}>
    <div className="ibk-drawer__in">
      <div className="ibk-drawer__head"><Language /><button aria-label={t.close} onClick={close}><Icon name="ui-close" /></button></div>
      <SearchButton />
      <nav className="ibk-drawer__nav"><Menu mobile /><a href={link('navCareers')}>{t.navCareers}</a></nav>
      <div className="ibk-drawer__util"><Utilities /></div>
    </div>
  </Dialog>
}
export function Header({ page }: { page: Page }) {
  const { t, open } = useApp()
  const { shown, show, ref } = useMenu()
  const [notice, setNotice] = useState(true)
  return <>
    <button className="ibk-skip" onClick={() => document.getElementById('main')?.focus()}>{t.skip}</button>
    {page === 'home' && notice && <aside className="ibk-notice">
      <div className="ibk-wrap ibk-wrap--chrome ibk-notice__in">
        <p className="ibk-notice__text"><b>{t.noticeTitle}</b> {t.noticeText} <button className="ibk-notice__open" onClick={() => open('fraud')}>{t.noticeOpen}</button></p>
        <button className="ibk-notice__close" aria-label={t.close} onClick={() => setNotice(false)}><Icon name="ui-close" /></button>
      </div>
    </aside>}
    <header className="ibk-header" ref={ref} onClick={e => { if ((e.target as Element).closest('a,.ibk-util')) show(false) }}>
      <div className="ibk-wrap ibk-wrap--chrome ibk-header__in">
        <a className="ibk-logo" aria-label={t.hero1Eyebrow + ' ' + t.home} href={link('home')}><Icon name="ibk-logo" /></a>
        <div className="ibk-header__right">
          <div className="ibk-util"><Utilities /><Language /><SearchButton /></div>
          <nav className="ibk-gnb">
            {primary.map(key => <a key={key} href={link(key)} aria-current={page === key ? 'page' : undefined}>{t[key]}</a>)}
            <button className="ibk-gnb__all" aria-expanded={shown} aria-controls="mega" onClick={() => show(!shown)}>{t.navAll}{caret}</button>
          </nav>
        </div>
        <button className="ibk-burger" aria-label={t.navAll} onClick={() => open('drawer')}><Icon name="ui-menu" /></button>
      </div>
      <div className="ibk-mega" hidden={!shown} id="mega">
        <div className="ibk-wrap ibk-wrap--chrome ibk-mega__in">
          <h2 className="ibk-mega__title">{t.navAll}</h2>
          <button className="ibk-mega__close" aria-label={t.close} onClick={() => show(false)}><Icon name="ui-close" /></button>
          <div className="ibk-mega__cols"><Menu /></div>
        </div>
      </div>
    </header>
  </>
}

function Sites({ title, items }: { title: string, items: [Key, string][] }) {
  const { t } = useApp()
  const { ref, show, shown } = useMenu()
  return <div className="ibk-site" ref={ref}>
    <button aria-expanded={shown} onClick={() => show(!shown)}>{title}{caret}</button>
    <ul hidden={!shown}>{items.map(([key, url]) => <li key={key}><a href={url} onClick={() => show(false)}>{t[key]}</a></li>)}</ul>
  </div>
}
export function Footer() {
  const { t, lang, open } = useApp()
  return <footer className="ibk-footer"><div className="ibk-wrap ibk-wrap--chrome ibk-footer__in">
    <div>
      <ul className="ibk-footer__links">
        <li><button onClick={() => open('privacy')}>{t.privacy}</button></li>
        <li><button onClick={() => open('fraud')}>{t.utilFraud}</button></li>
        <li><a href={link('aml')}>{t.amlPolicy}</a></li>
        <li><a href={link('navBranches')}>{t.utilNetwork}</a></li>
        <li><a href={link('utilContact')}>{t.utilContact}</a></li>
      </ul>
      <address>{office.address[lang]}<br />{office.name[lang]} <a href="tel:+959883004290">{office.phone}</a> · {office.hours[lang]} · <a href={'mailto:' + office.email}>{office.email}</a></address>
      <p className="ibk-footer__copy">{t.copyright}<br />{t.demo}</p>
    </div>
    <div className="ibk-footer__sites">
      <Sites title={t.global} items={[['korea', globalBank], ['indonesia', 'https://www.ibk.co.id/']]} />
      <Sites title={t.affiliates} items={[['capital', 'https://www.ibkc.co.kr/'], ['securities', 'https://www.ibks.com/']]} />
    </div>
  </div></footer>
}
export function Fraud() {
  const { t, lang, open } = useApp()
  return <Modal title={t.utilFraud} icon="ico-fraud" close={() => open(null)}>
    {[lang, ...languages.filter(code => code !== lang)].map(code => <section key={code} lang={code} className="warning">
      <h3>{names[code]}</h3><p>{labels.fraudText[code]}</p>
    </section>)}
  </Modal>
}
