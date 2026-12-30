import { useState } from 'react'
import { useApp } from '../app/AppContext'
import { Modal } from '../components/Dialog'
import { Filters } from '../components/Filters'
import { Icon } from '../components/Icon'
import { SearchBox } from '../components/SearchBox'
import { SubHero } from '../components/layout/SubHero'
import { categories, entries } from '../data/aml'
import { articles, boards } from '../data/articles'
import { dotDate } from '../lib/format'
import { link, navigate, closeModalRoute, followHashLink, type Route } from '../lib/router'
import { entryMatch, articleMatch } from '../lib/search'

export function LibraryPage({ page, param }: Route) {
  const { t, lang } = useApp()
  const aml = page === 'aml'
  const library = aml ? 'aml' : 'archive'
  const options = aml ? categories : boards
  const initial = param('category') ?? ''
  const category = Object.hasOwn(options, initial) ? initial : ''
  const select = (key: string) => {
    navigate(link(library, key ? { category: key } : {}))
  }
  const [q, change] = useState('')
  // A deep link or global search can open any document, even with a local filter active.
  const items = aml
    ? entries.map((d) => ({
        ...d,
        meta: categories[d.category][lang],
        text: d.kind === 'summary' ? d.summary : undefined,
        url: d.kind === 'external' ? d.url : undefined,
        matches: entryMatch(q, d),
      }))
    : articles.map((a) => ({
        ...a,
        meta: dotDate(a.date) + ' · ' + boards[a.category][lang],
        text: a.body,
        url: undefined,
        matches: articleMatch(q, a),
      }))
  const found = items.filter((item) => item.matches)
  const visible = found.filter((item) => !category || category === item.category)
  const selected = items.find((item) => item.id === param(aml ? 'doc' : 'article'))
  const target = (id?: string) => {
    const query = category ? { category } : {}
    return link(library, id ? { ...query, ...(aml ? { doc: id } : { article: id }) } : query)
  }
  return (
    <>
      <SubHero
        title={t[page]}
        lead={aml ? t.amlLead : t.archiveLead}
        art={aml ? 'art-aml' : 'art-about'}
      />
      <section className="ibk-section ibk-wrap ibk-section--last">
        <h2 className="ibk-section__title">{aml ? t.amlTitle : t.archive}</h2>
        <div className="ibk-filter">
          <Filters
            options={options}
            active={category}
            select={select}
            counts={aml ? found.map((d) => d.category) : undefined}
          />
          <SearchBox label={t.search} value={q} change={change} />
        </div>
        <div className="directory">
          {!visible.length && (
            <p role="status" className="ibk-empty">
              {t.empty}
            </p>
          )}
          {visible.map((item) => (
            <a
              key={item.id}
              className="directory-row"
              href={item.url ?? target(item.id)}
              onClick={item.url ? undefined : followHashLink}
              target={item.url ? '_blank' : undefined}
              rel="noreferrer"
            >
              <span>{item.meta}</span>
              <strong>{item.title[lang]}</strong>
              {item.url ? '↗' : <Icon name="ui-chevron" />}
            </a>
          ))}
        </div>
      </section>
      {selected?.text && (
        <Modal title={selected.title[lang]} close={() => closeModalRoute(target())}>
          <p className="count">{selected.meta}</p>
          {aml && <h3>{t.summary}</h3>}
          {selected.category === 'training' && (
            <Icon name="art-training" className="training-art" />
          )}
          <p className="prose">{selected.text[lang]}</p>
          {!aml && <p className="ibk-modal__call">{t.demo}</p>}
        </Modal>
      )}
    </>
  )
}
