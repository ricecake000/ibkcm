import { useEffect, useState } from 'react'
import { useApp } from '../../app/AppContext'
import { Icon } from '../../components/Icon'
import { useMedia } from '../../hooks/useMedia'
import { useMenu } from '../../hooks/useMenu'
import { useSlides } from '../../hooks/useSlides'
import { link } from '../../lib/router'
import { Controls } from './Carousel'

function Pills() {
  const { t } = useApp()
  const { ref, shown, show } = useMenu()
  const [pinned, pin] = useState(false)
  return (
    <div className="ibk-hero__pills">
      <div
        ref={ref}
        className={'ibk-pillmenu' + (shown ? ' is-open' : '')}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse' && !shown) {
            pin(false)
            show(true)
          }
        }}
        onPointerLeave={() => {
          if (!pinned && !ref.current?.contains(document.activeElement)) show(false)
        }}
      >
        <button
          className="ibk-pill ibk-pill--solid"
          aria-expanded={shown}
          onClick={() => {
            const next = !(shown && pinned)
            pin(next)
            show(next)
          }}
        >
          {t.commonCalculator}
        </button>
        <div className="ibk-pillmenu__list">
          {(['individual', 'group'] as const).map((type) => (
            <a key={type} href={link('commonCalculator', { type })}>
              {type === 'group' ? t.navGroup : t.navIndividual}
            </a>
          ))}
        </div>
      </div>
      <a className="ibk-pill" href={link('navBranches')}>
        {t.commonFinder}
      </a>
    </div>
  )
}

export function Hero({ blocked }: { blocked: boolean }) {
  const { t } = useApp()
  const slides = [
    [t.hero1Eyebrow, t.hero1Title, t.hero1Desc, t.hero1Cta, 'navAbout', 'art-hero-community'],
    [t.hero2Eyebrow, t.hero2Title, t.hero2Desc, t.hero2Cta, 'navIndividual', 'art-hero-individual'],
    [t.hero3Eyebrow, t.hero3Title, t.hero3Desc, t.hero3Cta, 'navGroup', 'art-hero-group'],
  ] as const
  const controls = useSlides(slides.length)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
  const [playback, setPlayback] = useState({ reducedMotion, paused: reducedMotion })
  if (playback.reducedMotion !== reducedMotion)
    setPlayback({ reducedMotion, paused: reducedMotion })
  const { paused } = playback
  const stopped = paused || hover || focus || blocked
  useEffect(() => {
    if (stopped) return
    const timer = setInterval(() => controls.move(1), 5000)
    return () => clearInterval(timer)
  }, [stopped, controls])
  return (
    <section
      className="ibk-hero"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => setFocus(e.currentTarget.contains(e.relatedTarget))}
    >
      <div className="ibk-wrap ibk-hero__in">
        <div className="ibk-hero__bar">
          <Pills />
          <Controls
            {...controls}
            paused={paused}
            toggle={() => setPlayback({ reducedMotion, paused: !paused })}
          />
        </div>
        <div className="ibk-stack">
          {slides.map(([eyebrow, title, desc, cta, page, art], i) => (
            <article
              key={page}
              className={'ibk-hero__slide' + (i === controls.index ? ' is-active' : '')}
              inert={i !== controls.index}
            >
              <div className="ibk-hero__text">
                <p className="ibk-hero__eyebrow">{eyebrow}</p>
                <h2 className="ibk-hero__title">{title}</h2>
                <p className="ibk-hero__desc">{desc}</p>
                <a className="ibk-hero__cta" href={link(page)}>
                  {cta}
                </a>
              </div>
              <Icon className="ibk-hero__art" name={art} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
