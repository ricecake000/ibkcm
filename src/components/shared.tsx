import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { i18n, type Lang } from '../data/labels'
import { link } from '../lib/router'
import { Icon, type SymbolId } from './SvgSprite'

export type Overlay = 'drawer' | 'fraud' | 'privacy' | 'search' | null
export const Context = createContext<{
  lang: Lang, setLang: (lang: Lang) => void, open: (overlay: Overlay) => void
}>(null!)
export function useApp() {
  const context = useContext(Context)
  return { ...context, t: i18n[context.lang] }
}

export function useMenu() {
  const [shown, show] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!shown) return
    function away(e: Event) {
      if (!ref.current?.contains(e.target as Node)) show(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') show(false)
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('focusin', away)
      document.removeEventListener('keydown', escape)
    }
  }, [shown])
  return { shown, show, ref }
}

type DialogProps = { title: string, close: () => void, children: ReactNode }
export function Dialog({ title, close, children, drawer }: DialogProps & { drawer?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.showModal()
    node.querySelector<HTMLInputElement>('input[type=search]')?.focus()
    return () => node.close()
  }, [])
  return <dialog className={drawer ? 'ibk-drawer' : 'ibk-modal'} aria-label={title} ref={ref}
    onCancel={close} onClick={e => {
      if (e.target === e.currentTarget || (e.target as Element).closest('a')) close()
    }}>{children}</dialog>
}
export function Modal({ title, close, children, icon = 'ibk-emblem' }: DialogProps & { icon?: SymbolId }) {
  const { t } = useApp()
  return <Dialog title={title} close={close}>
    <div className="ibk-modal__head">
      <Icon name={icon} className="ibk-ico" />
      <h2 className="ibk-modal__title">{title}</h2>
      <button className="ibk-modal__close" aria-label={t.close} onClick={close}><Icon name="ui-close" /></button>
    </div>
    <div className="ibk-modal__body">{children}</div>
    <div className="ibk-modal__foot"><button className="ibk-pill ibk-pill--solid" onClick={close}>{t.close}</button></div>
  </Dialog>
}

type HeroProps = { title: string, lead: string, art: SymbolId, tabs?: [string, string, boolean?][] }
export function SubHero({ title, lead, art, tabs }: HeroProps) {
  const { t } = useApp()
  return <>
    <nav className="ibk-crumb ibk-wrap ibk-wrap--chrome"><ol><li><a href={link('home')}>{t.home}</a></li><li aria-current="page">{title}</li></ol></nav>
    <div className="ibk-subhero"><div className="ibk-wrap ibk-subhero__in">
      <div className="ibk-subhero__text"><h1 className="ibk-subhero__title">{title}</h1>
        <p className="ibk-subhero__lead">{lead}</p>
      </div>
      <Icon className="ibk-subhero__art" name={art} />
    </div></div>
    {tabs && <nav className="ibk-subtabs ibk-wrap"><ul>
      {tabs.map(([label, url, active]) => <li key={url}><a href={url} aria-current={active ? 'page' : undefined}>{label}</a></li>)}
    </ul></nav>}
  </>
}
export function SearchBox({ value, change, label }: { value: string, change: (value: string) => void, label: string }) {
  return <label className="ibk-search">
    <input type="search" aria-label={label} placeholder={label} value={value} onChange={e => change(e.target.value)} />
    <span><Icon name="ui-search" /></span>
  </label>
}
export const dotDate = (date: string) => date.replaceAll('-', '.')
export const caret = <Icon className="ibk-caret" name="ui-caret" />
