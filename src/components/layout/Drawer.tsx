import { useApp } from '../../app/AppContext'
import { link } from '../../lib/router'
import { Dialog } from '../Dialog'
import { Icon } from '../Icon'
import { Language, SearchButton, Menu, Utilities } from './Header'

export function Drawer() {
  const { t, open } = useApp()
  const close = () => open(null)
  return (
    <Dialog drawer title={t.navAll} close={close}>
      <div className="ibk-drawer__in">
        <div className="ibk-drawer__head">
          <Language />
          <button aria-label={t.close} onClick={close}>
            <Icon name="ui-close" />
          </button>
        </div>
        <SearchButton />
        <nav className="ibk-drawer__nav">
          <Menu mobile />
          <a href={link('navCareers')}>{t.navCareers}</a>
        </nav>
        <div className="ibk-drawer__util">
          <Utilities />
        </div>
      </div>
    </Dialog>
  )
}
