import { useState } from 'react'
import { useApp } from '../../app/AppContext'
import { Icon } from '../../components/Icon'
import { articles, boards, type BoardKey } from '../../data/articles'
import { dotDate } from '../../lib/format'
import { link } from '../../lib/router'
import { Heading } from './Carousel'

export function NewsBoard({ category }: { category?: BoardKey }) {
  const { t, lang } = useApp()
  const [current, select] = useState<BoardKey>('activities')
  const active = category ?? current
  const tabs = { activities: t.tabActivities, news: t.tabNews, notices: t.tabNotices }
  const keys = Object.keys(tabs) as BoardKey[]
  const content = (
    <>
      <ul className="ibk-board">
        {articles
          .filter((a) => a.category === active)
          .map((a) => (
            <li key={a.id}>
              <a href={link('archive', { category: active, article: a.id })}>
                <time dateTime={a.date}>{dotDate(a.date)}</time>
                <span className="ibk-board__title">{a.title[lang]}</span>
              </a>
            </li>
          ))}
      </ul>
      <a className="ibk-more" href={link('archive', { category: active })}>
        <Icon name="ui-plus" />
        {t.commonMore}
      </a>
    </>
  )
  if (category)
    return (
      <section
        className={
          category === 'activities'
            ? 'ibk-card ibk-card--board is-activities'
            : 'ibk-card ibk-card--board'
        }
      >
        <Heading title={boards[category][lang]} />
        {content}
      </section>
    )
  return (
    <section className="ibk-card ibk-mboard">
      <div className="ibk-mboard__tabs" role="tablist" aria-label={t.newsTabsLabel}>
        {keys.map((key, index) => (
          <button
            key={key}
            role="tab"
            id={'board-' + key}
            aria-controls="board-panel"
            aria-selected={key === current}
            tabIndex={key === current ? 0 : -1}
            onClick={() => select(key)}
            onKeyDown={(event) => {
              if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
              event.preventDefault()
              const step = event.key === 'ArrowRight' ? 1 : -1
              const next =
                event.key === 'Home'
                  ? 0
                  : event.key === 'End'
                    ? keys.length - 1
                    : (index + step + keys.length) % keys.length
              select(keys[next])
              document.getElementById('board-' + keys[next])?.focus()
            }}
          >
            {tabs[key]}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="board-panel"
        aria-labelledby={'board-' + current}
        className="ibk-mboard__panel"
      >
        {content}
      </div>
    </section>
  )
}
