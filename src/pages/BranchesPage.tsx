import { useEffect, useState } from 'react'
import { useApp } from '../app/AppContext'
import { Filters } from '../components/Filters'
import { Icon } from '../components/Icon'
import { SearchBox } from '../components/SearchBox'
import { SubHero } from '../components/layout/SubHero'
import { branches, regions, findBranch, type Branch } from '../data/branches'
import { link, navigate, type Route } from '../lib/router'
import { officeMatch } from '../lib/search'

export function BranchesPage({ param }: Route) {
  const { t, lang } = useApp()
  const [q, change] = useState('')
  const [region, select] = useState('')
  const [toast, notify] = useState<{ message: string }>()
  const selected = findBranch(param('office'))
  function clearSelection() {
    if (selected) navigate(link('navBranches'))
  }
  const found = branches.filter((b) => officeMatch(q, b))
  const list = found.filter((b) => !region || b.region === region)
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
    return (
      <button className="copy-number" title={t.copy} onClick={() => copy(b.phone)}>
        {b.phone}
        <Icon name="ui-copy" />
      </button>
    )
  }
  return (
    <>
      <SubHero title={t.utilNetwork} lead={t.branchLead} art="art-hero-community" />
      <section className="ibk-wrap ibk-section ibk-section--last">
        <h2 className="ibk-section__title">{t.commonFinder}</h2>
        <div className="ibk-filter branch-filter">
          <Filters
            options={regions}
            active={region}
            select={(key) => {
              clearSelection()
              select(key)
            }}
            counts={found.map((b) => b.region)}
          />
          <div className="branch-query">
            <SearchBox
              label={t.branchSearch}
              value={q}
              change={(value) => {
                clearSelection()
                change(value)
              }}
            />
            <p role="status" className="count">
              {t.results} ({list.length})
            </p>
          </div>
        </div>
        {!list.length && <p className="ibk-empty">{t.empty}</p>}
        {selected && (
          <div className="ibk-detail-panel office-detail" id="office">
            <div>
              <h3>
                {selected.name[lang]} · {regions[selected.region][lang]}
              </h3>
              <p lang={selected.isHeadOffice ? lang : 'my'}>{selected.address[lang]}</p>
              {phone(selected)}
            </div>
            <a className="ibk-pill" href={link('navBranches')}>
              {t.close}
            </a>
          </div>
        )}
        {list.length > 0 && (
          <table className="ibk-table offices">
            <thead>
              <tr>
                <th>{t.navBranches}</th>
                <th>{t.region}</th>
                <th>{t.address}</th>
                <th>{t.phone}</th>
              </tr>
            </thead>
            <tbody>
              {list.map((b) => (
                <tr key={b.id}>
                  <th scope="row">
                    <a href={link('navBranches', { office: b.id })}>{b.name[lang]}</a>
                  </th>
                  <td>{regions[b.region][lang]}</td>
                  <td lang={b.isHeadOffice ? lang : 'my'}>{b.address[lang]}</td>
                  <td>{phone(b)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      <div className={'ibk-toast' + (toast ? ' is-on' : '')} role="status">
        {toast?.message}
      </div>
    </>
  )
}
