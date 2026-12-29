import { useEffect, useState, type ReactNode } from 'react'
import { Icon, type SymbolId } from '../components/SvgSprite'
import { dotDate, useApp, useMenu } from '../components/shared'
import { articles, boards, type Board } from '../data/articles'
import { products } from '../data/products'
import { link, productLink } from '../lib/router'

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const media = matchMedia(query)
    const update = () => setMatches(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}
function useSlides(length: number) {
  const [index, setIndex] = useState(0)
  const move = (by: number) => setIndex(n => (n + by + length) % length)
  return { index, move, length }
}
type ControlsProps = ReturnType<typeof useSlides> & { paused?: boolean, toggle?: () => void }
function Controls({ index, move, length, paused, toggle }: ControlsProps) {
  const { t } = useApp()
  return <div className="ibk-ctl">
    <button className="ibk-ctl__btn" aria-label={t.prev} onClick={() => move(-1)}><Icon name="ui-prev" /></button>
    <span className="ibk-ctl__count"><b>{index + 1}</b> / {length}</span>
    <button className="ibk-ctl__btn" aria-label={t.next} onClick={() => move(1)}><Icon name="ui-next" /></button>
    {toggle && <button className="ibk-ctl__btn ibk-ctl__btn--toggle" aria-label={paused ? t.play : t.pause} onClick={toggle}>
      <Icon name={paused ? 'ui-play' : 'ui-pause'} />
    </button>}
  </div>
}
function Pills() {
  const { t } = useApp()
  const { ref, shown, show } = useMenu()
  const [pinned, pin] = useState(false)
  return <div className="ibk-hero__pills">
    <div ref={ref} className={'ibk-pillmenu' + (shown ? ' is-open' : '')}
      onPointerEnter={e => { if (e.pointerType === 'mouse' && !shown) { pin(false); show(true) } }}
      onPointerLeave={() => { if (!pinned && !ref.current?.contains(document.activeElement)) show(false) }}>
      <button className="ibk-pill ibk-pill--solid" aria-expanded={shown}
        onClick={() => { const next = !(shown && pinned); pin(next); show(next) }}>{t.commonCalculator}</button>
      <div className="ibk-pillmenu__list">{(['individual', 'group'] as const).map(type =>
        <a key={type} href={link('commonCalculator', { type })}>{type === 'group' ? t.navGroup : t.navIndividual}</a>)}</div>
    </div>
    <a className="ibk-pill" href={link('navBranches')}>{t.commonFinder}</a>
  </div>
}
function Hero({ blocked }: { blocked: boolean }) {
  const { t } = useApp()
  const slides = [
    [t.hero1Eyebrow, t.hero1Title, t.hero1Desc, t.hero1Cta, 'navAbout', 'art-hero-community'],
    [t.hero2Eyebrow, t.hero2Title, t.hero2Desc, t.hero2Cta, 'navIndividual', 'art-hero-individual'],
    [t.hero3Eyebrow, t.hero3Title, t.hero3Desc, t.hero3Cta, 'navGroup', 'art-hero-group'],
  ] as const
  const controls = useSlides(slides.length)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [paused, pause] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const stopped = paused || hover || focus || blocked
  useEffect(() => {
    if (stopped) return
    const timer = setInterval(() => controls.move(1), 5000)
    return () => clearInterval(timer)
  }, [stopped, controls.index])
  return <section className="ibk-hero" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
    onFocus={() => setFocus(true)} onBlur={e => setFocus(e.currentTarget.contains(e.relatedTarget))}>
    <div className="ibk-wrap ibk-hero__in">
      <div className="ibk-hero__bar"><Pills /><Controls {...controls} paused={paused} toggle={() => pause(!paused)} /></div>
      <div className="ibk-stack">
        {slides.map(([eyebrow, title, desc, cta, page, art], i) =>
          <article key={page} className={'ibk-hero__slide' + (i === controls.index ? ' is-active' : '')} inert={i !== controls.index}>
            <div className="ibk-hero__text">
              <p className="ibk-hero__eyebrow">{eyebrow}</p>
              <h2 className="ibk-hero__title">{title}</h2>
              <p className="ibk-hero__desc">{desc}</p>
              <a className="ibk-hero__cta" href={link(page)}>{cta}</a>
            </div>
            <Icon className="ibk-hero__art" name={art} />
          </article>)}
      </div>
    </div>
  </section>
}
const dome = <Icon name="art-dome" className="ibk-card__dome" />
function Heading({ title, children }: { title: string, children?: ReactNode }) {
  return <div className="ibk-card__head"><h2 className="ibk-card__label">{title}</h2>{children}</div>
}
type Slide = [string, string, SymbolId, string]
function Carousel({ kind, title, slides }: { kind: string, title: string, slides: Slide[] }) {
  const controls = useSlides(slides.length)
  const highlight = kind === 'highlight'
  return <section className={'ibk-card ibk-card--' + kind} aria-label={title}>
    {highlight && dome}
    <Heading title={title}><Controls {...controls} /></Heading>
    <div className="ibk-stack" aria-live="polite">
      {slides.map(([name, desc, art, url], i) => {
        const image = <Icon name={art} className="ibk-card__art" />
        return <a key={art} inert={i !== controls.index} className={'ibk-card__slide' + (i === controls.index ? ' is-active' : '')} href={url}>
          <h3 className="ibk-card__title">{name}</h3>
          {!highlight && image}
          <p className="ibk-card__desc">{desc}</p>
          {highlight && image}
        </a>
      })}
    </div>
  </section>
}
function NewsBoard({ category }: { category?: Board }) {
  const { t, lang } = useApp()
  const [current, select] = useState<Board>('activities')
  const active = category ?? current
  const tabs = { activities: t.tabActivities, news: t.tabNews, notices: t.tabNotices }
  const keys = Object.keys(tabs) as Board[]
  const content = <>
    <ul className="ibk-board">{articles.filter(a => a.category === active).map(a =>
      <li key={a.id}><a href={link('archive', { category: active, article: a.id })}>
        <time dateTime={a.date}>{dotDate(a.date)}</time><span className="ibk-board__title">{a.title[lang]}</span>
      </a></li>)}</ul>
    <a className="ibk-more" href={link('archive', { category: active })}><Icon name="ui-plus" />{t.commonMore}</a>
  </>
  if (category) return <section className={'ibk-card ibk-card--board is-' + category}>
    <Heading title={boards[category][lang]} />{content}
  </section>
  return <section className="ibk-card ibk-mboard">
    <div className="ibk-mboard__tabs" role="tablist">
      {keys.map((key, index) => <button key={key} role="tab" id={'board-' + key} aria-controls="board-panel"
        aria-selected={key === current} tabIndex={key === current ? 0 : -1} onClick={() => select(key)}
        onKeyDown={event => {
          if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
          event.preventDefault()
          const step = event.key === 'ArrowRight' ? 1 : -1
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? keys.length - 1 : (index + step + keys.length) % keys.length
          select(keys[next])
          document.getElementById('board-' + keys[next])?.focus()
        }}>{tabs[key]}</button>)}
    </div>
    <div role="tabpanel" id="board-panel" aria-labelledby={'board-' + current} className="ibk-mboard__panel">{content}</div>
  </section>
}
function Alerts() {
  const { t, open } = useApp()
  const arrow = <Icon name="ui-chevron" className="ibk-alert__chev" />
  return <section className="ibk-card ibk-card--alerts">
    <Heading title={t.cardAlerts} />
    <div className="ibk-alerts">
      <button className="ibk-alert" onClick={() => open('fraud')}>
        <span className="ibk-alert__ico"><Icon name="ico-fraud" className="ibk-ico" /></span>
        <span className="ibk-alert__title">{t.warning}</span>{arrow}
      </button>
      <a className="ibk-alert" href={link('aml')}>
        <span className="ibk-alert__ico"><Icon name="ico-compliance" className="ibk-ico" /></span>
        <span><span className="ibk-alert__sub">{t.aml}</span><span className="ibk-alert__title">{t.directives}</span></span>{arrow}
      </a>
    </div>
  </section>
}
function Mall() {
  const { t } = useApp()
  const tiles = {
    agriculture: t.mallAgriculture, enterprise: t.mallEnterprise, staff: t.mallStaff, grocery: t.mallGrocery,
    fishery: t.mallFishery, foreign: t.mallForeign, housing: t.mallHousing, regular: t.mallGroup, health: t.mallHealth
  }
  return <section className="ibk-card ibk-card--mall">
    <Heading title={t.cardMall} />
    <div className="ibk-mall">{Object.entries(tiles).map(([id, title]) => {
      const p = products.find(p => p.id === id)!
      return <a key={id} href={productLink(p)}><Icon name={p.icon} className="ibk-ico" /><span>{title}</span></a>
    })}</div>
  </section>
}
function Bento() {
  const mobile = useMedia('(max-width: 767px)')
  const { t } = useApp()
  const featured = <Carousel kind="featured" title={t.cardFeatured} slides={[
    [t.loanAgriculture, t.featAgriculture, 'art-feat-agriculture', link('navIndividual', { product: 'agriculture' })],
    [t.loanEnterprise, t.featEnterprise, 'art-feat-enterprise', link('navIndividual', { product: 'enterprise' })],
    [t.loanRegular, t.featRegular, 'art-feat-group', link('navGroup', { product: 'regular' })],
  ]} />
  const highlights = <Carousel kind="highlight" title={t.cardHighlights} slides={[
    [t.hl1Title, t.hl1Desc, 'art-hl-amount', link('navGroup')],
    [t.hl2Title, t.hl2Desc, 'art-hl-term', link('commonCalculator')],
    [t.hl3Title, t.hl3Desc, 'art-hl-saving', link('navGroup', { section: 'comparison' })],
  ]} />
  const careers = <Carousel kind="careers" title={t.cardJoin} slides={[
    [t.officer, t.officerLead, 'art-careers', link('navCareers')],
    [t.risk, t.riskLead, 'art-careers-branch', link('navCareers')],
  ]} />
  const aml = <a className="ibk-card ibk-card--esg" href={link('aml')}>
    <h2 className="ibk-card__title">{t.amlTitle}</h2><p className="ibk-card__desc">{t.amlDesc}</p>
    <Icon className="ibk-card__art" name="art-aml" />
  </a>
  const about = <a className="ibk-card ibk-card--about" href={link('navAbout')}>
    {dome}<h2 className="ibk-card__title">{t.aboutTitle}</h2><p className="ibk-card__desc">{t.aboutDesc}</p>
    <Icon className="ibk-card__art" name="art-about" />
  </a>
  const shortcuts = [
    [t.commonCalculator, link('commonCalculator')], [t.eligibility, link('navIndividual', { section: 'terms' })],
    [t.subDocuments, link('navIndividual', { section: 'documents' })], [t.offices, link('navBranches')],
    [t.ceo, link('navAbout', { tab: 'ceo' })], [t.heritage, link('navAbout', { tab: 'heritage' })],
    [t.navCareers, link('navCareers')], [t.inquiry, link('utilContact')],
  ]
  const services = <section className="ibk-card ibk-card--links"><Heading title={t.cardLinks} />
    <ul className="ibk-links">{shortcuts.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
  </section>
  return <div className="ibk-bento"><div className="ibk-wrap ibk-bento__grid">
    {mobile ? <>{featured}{highlights}<Alerts /><Mall /><NewsBoard />{aml}{about}{careers}{services}</> : <>
      <div className="ibk-bento__col">{featured}<NewsBoard category="activities" />{aml}{careers}</div>
      <div className="ibk-bento__col">{highlights}<Mall /><NewsBoard category="notices" /></div>
      <div className="ibk-bento__col"><Alerts /><NewsBoard category="news" />{about}{services}</div>
    </>}
  </div></div>
}
export function Home({ blocked }: { blocked: boolean }) {
  const { t } = useApp()
  const quick = ['navIndividual', 'navGroup', 'commonCalculator', 'navBranches', 'aml', 'utilContact'] as const
  const channels = ['ch-individual', 'ch-group', 'ch-calculator', 'ch-branch'] as const
  return <>
    <h1 className="ibk-sr">{t.hero1Eyebrow}</h1>
    <Hero blocked={blocked} />
    <nav className="ibk-quick ibk-wrap" aria-label={t.services}><ul>
      {quick.map(key => <li key={key}><a href={link(key)}>{key === 'navBranches' ? t.quickLocator : t[key]}</a></li>)}
    </ul></nav>
    <Bento />
    <section className="ibk-strip"><div className="ibk-wrap ibk-strip__in">
      <div className="ibk-channels">{channels.map((art, i) =>
        <a key={art} href={link(quick[i])}><Icon name={art} /><span>{i === 3 ? t.utilNetwork : t[quick[i]]}</span></a>)}</div>
      <div className="ibk-visuals">
        <a href={link('navAbout', { tab: 'ceo' })}><Icon name="art-ceo" />{t.ceoVision}</a>
        <a href={link('aml', { category: 'training' })}><Icon name="art-training" />{t.trainingLink}</a>
      </div>
    </div></section>
  </>
}
