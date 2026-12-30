import { useApp } from '../app/AppContext'
import { SubHero } from '../components/layout/SubHero'
import { link } from '../lib/router'

export function NotFoundPage() {
  const { t } = useApp()
  return (
    <>
      <SubHero title={t.notFound} lead={t.notFoundLead} art="art-about" />
      <section className="ibk-wrap ibk-section ibk-section--last">
        <a className="ibk-pill ibk-pill--solid" href={link('home')}>
          {t.backHome}
        </a>
      </section>
    </>
  )
}
