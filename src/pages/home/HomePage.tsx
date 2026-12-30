import { useApp } from '../../app/AppContext'
import { Icon } from '../../components/Icon'
import { useMedia } from '../../hooks/useMedia'
import { link } from '../../lib/router'
import { Carousel, Dome, Heading } from './Carousel'
import { Hero } from './Hero'
import { NewsBoard } from './NewsBoard'
import { ProductMall } from './ProductMall'
import { careerSlides, featuredSlides, highlightSlides, quickNav, channels } from './homeContent'

function Alerts() {
  const { t, open } = useApp()
  const arrow = <Icon name="ui-chevron" className="ibk-alert__chev" />
  return (
    <section className="ibk-card ibk-card--alerts">
      <Heading title={t.cardAlerts} />
      <div className="ibk-alerts">
        <button className="ibk-alert" onClick={() => open('fraud')}>
          <span className="ibk-alert__ico">
            <Icon name="ico-fraud" className="ibk-ico" />
          </span>
          <span className="ibk-alert__title">{t.warning}</span>
          {arrow}
        </button>
        <a className="ibk-alert" href={link('aml')}>
          <span className="ibk-alert__ico">
            <Icon name="ico-compliance" className="ibk-ico" />
          </span>
          <span>
            <span className="ibk-alert__sub">{t.aml}</span>
            <span className="ibk-alert__title">{t.directives}</span>
          </span>
          {arrow}
        </a>
      </div>
    </section>
  )
}

function Bento() {
  const mobile = useMedia('(max-width: 767px)')
  const { t } = useApp()
  const featured = <Carousel kind="featured" title={t.cardFeatured} slides={featuredSlides} />
  const highlights = <Carousel kind="highlight" title={t.cardHighlights} slides={highlightSlides} />
  const careers = <Carousel kind="careers" title={t.cardJoin} slides={careerSlides} />
  const aml = (
    <a className="ibk-card ibk-card--esg" href={link('aml')}>
      <h2 className="ibk-card__title">{t.amlTitle}</h2>
      <p className="ibk-card__desc">{t.amlDesc}</p>
      <Icon className="ibk-card__art" name="art-aml" />
    </a>
  )
  const about = (
    <a className="ibk-card ibk-card--about" href={link('navAbout')}>
      <Dome />
      <h2 className="ibk-card__title">{t.aboutTitle}</h2>
      <p className="ibk-card__desc">{t.aboutDesc}</p>
      <Icon className="ibk-card__art" name="art-about" />
    </a>
  )
  const shortcuts = [
    [t.commonCalculator, link('commonCalculator')],
    [t.eligibility, link('navIndividual', { section: 'terms' })],
    [t.subDocuments, link('navIndividual', { section: 'documents' })],
    [t.offices, link('navBranches')],
    [t.ceo, link('navAbout', { tab: 'ceo' })],
    [t.heritage, link('navAbout', { tab: 'heritage' })],
    [t.navCareers, link('navCareers')],
    [t.inquiry, link('utilContact')],
  ]
  const services = (
    <section className="ibk-card ibk-card--links">
      <Heading title={t.cardLinks} />
      <ul className="ibk-links">
        {shortcuts.map(([name, url]) => (
          <li key={url}>
            <a href={url}>{name}</a>
          </li>
        ))}
      </ul>
    </section>
  )
  return (
    <div className="ibk-bento">
      <div className="ibk-wrap ibk-bento__grid">
        {mobile ? (
          <>
            {featured}
            {highlights}
            <Alerts />
            <ProductMall />
            <NewsBoard />
            {aml}
            {about}
            {careers}
            {services}
          </>
        ) : (
          <>
            <div className="ibk-bento__col">
              {featured}
              <NewsBoard category="activities" />
              {aml}
              {careers}
            </div>
            <div className="ibk-bento__col">
              {highlights}
              <ProductMall />
              <NewsBoard category="notices" />
            </div>
            <div className="ibk-bento__col">
              <Alerts />
              <NewsBoard category="news" />
              {about}
              {services}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export function HomePage({ blocked }: { blocked: boolean }) {
  const { t } = useApp()
  return (
    <>
      <h1 className="ibk-sr">{t.hero1Eyebrow}</h1>
      <Hero blocked={blocked} />
      <nav className="ibk-quick ibk-wrap" aria-label={t.services}>
        <ul>
          {quickNav.map(({ page, label }) => (
            <li key={page}>
              <a href={link(page)}>{t[label]}</a>
            </li>
          ))}
        </ul>
      </nav>
      <Bento />
      <section className="ibk-strip">
        <div className="ibk-wrap ibk-strip__in">
          <div className="ibk-channels">
            {channels.map(({ art, page, label }) => (
              <a key={art} href={link(page)}>
                <Icon name={art} />
                <span>{t[label]}</span>
              </a>
            ))}
          </div>
          <div className="ibk-visuals">
            <a href={link('navAbout', { tab: 'ceo' })}>
              <Icon name="art-ceo" />
              {t.ceoVision}
            </a>
            <a href={link('aml', { category: 'training' })}>
              <Icon name="art-training" />
              {t.trainingLink}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
