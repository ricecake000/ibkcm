import type { ReactNode } from 'react'
import { useApp } from '../../app/AppContext'
import { Icon } from '../../components/Icon'
import { getProduct } from '../../data/products'
import { useSlides } from '../../hooks/useSlides'
import { productLink } from '../../lib/router'
import type { Slide } from './homeContent'

type ControlsProps = ReturnType<typeof useSlides> & { paused?: boolean; toggle?: () => void }
export function Controls({ index, move, length, paused, toggle }: ControlsProps) {
  const { t } = useApp()
  return (
    <div className="ibk-ctl">
      <button className="ibk-ctl__btn" aria-label={t.prev} onClick={() => move(-1)}>
        <Icon name="ui-prev" />
      </button>
      <span className="ibk-ctl__count">
        <b>{index + 1}</b> / {length}
      </span>
      <button className="ibk-ctl__btn" aria-label={t.next} onClick={() => move(1)}>
        <Icon name="ui-next" />
      </button>
      {toggle && (
        <button
          className="ibk-ctl__btn ibk-ctl__btn--toggle"
          aria-label={paused ? t.play : t.pause}
          onClick={toggle}
        >
          <Icon name={paused ? 'ui-play' : 'ui-pause'} />
        </button>
      )}
    </div>
  )
}

export function Dome() {
  return <Icon name="art-dome" className="ibk-card__dome" />
}

export function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="ibk-card__head">
      <h2 className="ibk-card__label">{title}</h2>
      {children}
    </div>
  )
}

export function Carousel({
  kind,
  title,
  slides,
}: {
  kind: 'highlight' | 'featured' | 'careers'
  title: string
  slides: readonly Slide[]
}) {
  const { t } = useApp()
  const controls = useSlides(slides.length)
  const highlight = kind === 'highlight'
  return (
    <section className={'ibk-card ibk-card--' + kind} aria-label={title}>
      {highlight && <Dome />}
      <Heading title={title}>
        <Controls {...controls} />
      </Heading>
      <div className="ibk-stack" aria-live="polite">
        {slides.map((slide, i) => {
          const { art, title, description } = slide
          const url = 'product' in slide ? productLink(getProduct(slide.product)) : slide.url

          const image = <Icon name={art} className="ibk-card__art" />
          return (
            <a
              key={art}
              inert={i !== controls.index}
              className={'ibk-card__slide' + (i === controls.index ? ' is-active' : '')}
              href={url}
            >
              <h3 className="ibk-card__title">{t[title]}</h3>
              {!highlight && image}
              <p className="ibk-card__desc">{t[description]}</p>
              {highlight && image}
            </a>
          )
        })}
      </div>
    </section>
  )
}
