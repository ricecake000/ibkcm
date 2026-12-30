import { useRef, useLayoutEffect, type ReactNode } from 'react'
import { useApp } from '../app/AppContext'
import { names } from '../app/navigation'
import { labels, languages } from '../i18n'
import { Icon } from './Icon'
import type { SymbolId } from './svgManifest'

type DialogProps = { title: string; close: () => void; children: ReactNode }
export function Dialog({ title, close, children, drawer }: DialogProps & { drawer?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    const root = document.documentElement
    if (!document.querySelector('dialog[open]')) {
      const gap = Math.max(0, window.innerWidth - root.clientWidth)
      if (gap > 0) root.style.setProperty('--ibk-scrollbar-gap', `${gap}px`)
      else root.style.removeProperty('--ibk-scrollbar-gap')
    }
    node.showModal()
    node.querySelector<HTMLInputElement>('input[type=search]')?.focus()
    return () => {
      node.close()
      if (!document.querySelector('dialog[open]')) {
        root.style.removeProperty('--ibk-scrollbar-gap')
      }
    }
  }, [])
  return (
    <dialog
      className={drawer ? 'ibk-drawer' : 'ibk-modal'}
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget || (e.target as Element).closest('a')) close()
      }}
    >
      {children}
    </dialog>
  )
}

export function Modal({
  title,
  close,
  children,
  icon = 'ibk-emblem',
}: DialogProps & { icon?: SymbolId }) {
  const { t } = useApp()
  return (
    <Dialog title={title} close={close}>
      <div className="ibk-modal__head">
        <Icon name={icon} className="ibk-ico" />
        <h2 className="ibk-modal__title">{title}</h2>
        <button className="ibk-modal__close" aria-label={t.close} onClick={close}>
          <Icon name="ui-close" />
        </button>
      </div>
      <div className="ibk-modal__body">{children}</div>
      <div className="ibk-modal__foot">
        <button className="ibk-pill ibk-pill--solid" onClick={close}>
          {t.close}
        </button>
      </div>
    </Dialog>
  )
}

export function FraudDialog() {
  const { t, lang, open } = useApp()
  return (
    <Modal title={t.utilFraud} icon="ico-fraud" close={() => open(null)}>
      {[lang, ...languages.filter((code) => code !== lang)].map((code) => (
        <section key={code} lang={code} className="warning">
          <h3>{names[code]}</h3>
          <p>{labels.fraudText[code]}</p>
        </section>
      ))}
    </Modal>
  )
}
