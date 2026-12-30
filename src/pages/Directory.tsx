import { useEffect, useState } from 'react'
import { Icon } from '../components/SvgSprite'
import { dotDate, Modal, SearchBox, SubHero, useApp } from '../components/shared'
import { categories, entries } from '../data/aml'
import { articles, boards } from '../data/articles'
import { branches, regions, type Branch } from '../data/branches'
import { products } from '../data/products'
import type { Localized } from '../data/labels'
import { link, productLink, type Route } from '../lib/router'

function matches(q: string, ...fields: (string | Localized)[]) {
  const clean = (s: string) => s.toLowerCase().replace(/[\s()+–-]/g, '')
  const query = clean(q)
  return fields.some(field => (typeof field === 'string' ? [field] : Object.values(field)).some(v => clean(v).includes(query)))
}
const officeMatch = (q: string, b: Branch) => matches(q, b.name, regions[b.region], b.phone, b.address)
const entryMatch = (q: string, d: typeof entries[number]) => matches(q, d.title, categories[d.category], d.id, d.summary ?? '')
const articleMatch = (q: string, a: typeof articles[number]) => matches(q, a.title, a.body, boards[a.category], a.date)
const documentLink = (entry: typeof entries[number]) => entry.url ?? link('aml', { doc: entry.id })

export function Search() {
  const { lang, t, open } = useApp()
  const [q, change] = useState('')
  const results = [
    ...products.filter(p => matches(q, p.name, p.uses, p.description, p.type, p.type === 'individual' ? t.navIndividual : t.navGroup)).map(p => [t.cardMall, p.name[lang], productLink(p)] as const),
    ...branches.filter(b => officeMatch(q, b)).map(b => [t.navBranches, b.name[lang] + ' · ' + regions[b.region][lang], link('navBranches', { office: b.name.en })] as const),
    ...entries.filter(d => entryMatch(q, d)).map(d => [t.aml, d.title[lang], documentLink(d)] as const),
    ...articles.filter(a => articleMatch(q, a)).map(a => [boards[a.category][lang], a.title[lang], link('archive', { article: a.id })] as const),
  ]
  return <Modal title={t.search} icon="ui-search" close={() => open(null)}>
    <div className="ibk-filter global-query"><SearchBox value={q} change={change} label={t.search} /></div>
    <p className="count" role="status">{results.length ? t.results + ' (' + results.length + ')' : t.empty}</p>
    {results.map(([group, label, url]) => <a className="result-row" key={url} href={url}>
      <small>{group}</small><strong>{label}</strong>
    </a>)}
  </Modal>
}

function Filters({ options, active, select, counts }: {
  options: Record<string, Localized>, active: string, select: (key: string) => void, counts?: string[]
}) {
  const { t, lang } = useApp()
  return <div className="ibk-filter__pills">
    {['', ...Object.keys(options)].map(key =>
      <button key={key} aria-pressed={active === key} onClick={() => select(key)}>
        {key ? options[key][lang] : t.all}{counts && ' (' + (key ? counts.filter(k => k === key).length : counts.length) + ')'}
      </button>)}
  </div>
}
export function Branches({ param }: Route) {
  const { t, lang } = useApp()
  const [q, change] = useState('')
  const [region, select] = useState('')
  const [toast, notify] = useState<{ message: string }>()
  const selected = branches.find(b => b.name.en === param('office'))
  function clearSelection() {
    if (selected) location.hash = link('navBranches')
  }
  const found = branches.filter(b => officeMatch(q, b))
  const list = found.filter(b => !region || b.region === region)
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => notify(undefined), 2200)
    return () => clearTimeout(timer)
  }, [toast])
  async function copy(phone: string) {
    try {
      await navigator.clipboard.writeText(phone)
      notify({ message: t.copied })
    } catch {
      notify({ message: t.copyFailed })
    }
  }
  function phone(b: Branch) {
    return <button className="copy-number" title={t.copy} onClick={() => copy(b.phone)}>{b.phone}
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
        <rect x="7" y="6" width="10" height="12" rx="2" /><path d="M5 14H3V2h10v2" />
      </svg>
    </button>
  }
  return <>
    <SubHero title={t.utilNetwork} lead={t.branchLead} art="art-hero-community" />
    <section className="ibk-wrap ibk-section ibk-section--last">
      <h2 className="ibk-section__title">{t.commonFinder}</h2>
      <div className="ibk-filter branch-filter">
        <Filters options={regions} active={region} select={key => { clearSelection(); select(key) }} counts={found.map(b => b.region)} />
        <div className="branch-query">
          <SearchBox label={t.branchSearch} value={q} change={value => { clearSelection(); change(value) }} />
          <p role="status" className="count">{t.results} ({list.length})</p>
        </div>
      </div>
      {!list.length && <p className="ibk-empty">{t.empty}</p>}
      {selected && <div className="ibk-loan-detail office-detail" id="office">
        <div><h3>{selected.name[lang]} · {regions[selected.region][lang]}</h3><p>{selected.address[lang]}</p>{phone(selected)}</div>
        <a className="ibk-pill" href={link('navBranches')}>{t.close}</a>
      </div>}
      {list.length > 0 && <table className="ibk-table offices">
        <thead><tr><th>{t.navBranches}</th><th>{t.region}</th><th>{t.address}</th><th>{t.phone}</th></tr></thead>
        <tbody>{list.map(b => <tr key={b.name.en}>
          <th scope="row"><a href={link('navBranches', { office: b.name.en })}>{b.name[lang]}</a></th>
          <td>{regions[b.region][lang]}</td><td lang={b === branches[0] ? lang : 'my'}>{b.address[lang]}</td>
          <td>{phone(b)}</td>
        </tr>)}</tbody>
      </table>}
    </section>
    <div className={'ibk-toast' + (toast ? ' is-on' : '')} role="status">{toast?.message}</div>
  </>
}

export function Library({ page, param }: Route) {
  const { t, lang } = useApp()
  const aml = page === 'aml'
  const options = aml ? categories : boards
  const initial = param('category') ?? ''
  const category = Object.hasOwn(options, initial) ? initial : ''
  const select = (key: string) => { location.hash = link(page, key ? { category: key } : {}) }
  const [q, change] = useState('')
  // A deep link or global search can open any document, even with a local filter active.
  const items = aml ? entries.map(d => ({
    ...d, meta: categories[d.category][lang], text: d.summary, matches: entryMatch(q, d),
  })) : articles.map(a => ({
    ...a, meta: dotDate(a.date) + ' · ' + boards[a.category][lang], text: a.body, url: undefined, matches: articleMatch(q, a),
  }))
  const found = items.filter(item => item.matches)
  const visible = found.filter(item => !category || category === item.category)
  const selected = items.find(item => item.id === param(aml ? 'doc' : 'article'))
  const target = (id?: string) => {
    const query = category ? { category } : {}
    return link(page, id ? { ...query, ...(aml ? { doc: id } : { article: id }) } : query)
  }
  return <>
    <SubHero title={t[page]} lead={aml ? t.amlLead : t.archiveLead} art={aml ? 'art-aml' : 'art-about'} />
    <section className="ibk-section ibk-wrap ibk-section--last">
      <h2 className="ibk-section__title">{aml ? t.amlTitle : t.archive}</h2>
      <div className="ibk-filter">
        <Filters options={options} active={category} select={select} counts={aml ? found.map(d => d.category) : undefined} />
        <SearchBox label={t.search} value={q} change={change} />
      </div>
      <div className="directory">
        {!visible.length && <p role="status" className="ibk-empty">{t.empty}</p>}
        {visible.map(item => <a key={item.id} className="directory-row" href={item.url ?? target(item.id)}
          target={item.url ? '_blank' : undefined} rel="noreferrer">
          <span>{item.meta}</span><strong>{item.title[lang]}</strong>
          {item.url ? '↗' : <Icon name="ui-chevron" />}
        </a>)}
      </div>
    </section>
    {selected?.text && <Modal title={selected.title[lang]} close={() => { location.hash = target() }}>
      <p className="count">{selected.meta}</p>
      {aml && <h3>{t.summary}</h3>}
      {selected.category === 'training' && <Icon name="art-training" className="training-art" />}
      <p className="prose">{selected.text[lang]}</p>
      {!aml && <p className="ibk-modal__call">{t.demo}</p>}
    </Modal>}
  </>
}
