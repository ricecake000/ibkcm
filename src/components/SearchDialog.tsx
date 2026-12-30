import { useState } from 'react'
import { useApp } from '../app/AppContext'
import { followHashLink } from '../lib/router'
import { searchSite } from '../lib/search'
import { Modal } from './Dialog'
import { SearchBox } from './SearchBox'

export function SearchDialog() {
  const { lang, t, open } = useApp()
  const [q, change] = useState('')
  const results = searchSite(q, lang)
  return (
    <Modal title={t.search} icon="ui-search" close={() => open(null)}>
      <div className="ibk-filter global-query">
        <SearchBox value={q} change={change} label={t.search} />
      </div>
      <p className="count" role="status">
        {results.length ? t.results + ' (' + results.length + ')' : t.empty}
      </p>
      {results.map(({ group, label, url, external }) => (
        <a
          className="result-row"
          key={url}
          href={url}
          onClick={external ? undefined : followHashLink}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
        >
          <small>{group}</small>
          <strong>{label}</strong>
        </a>
      ))}
    </Modal>
  )
}
