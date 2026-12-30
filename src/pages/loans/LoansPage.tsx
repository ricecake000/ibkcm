import { useApp } from '../../app/AppContext'
import { Icon } from '../../components/Icon'
import { SubHero } from '../../components/layout/SubHero'
import { criteria, documents, exemption, products, findProduct } from '../../data/products'
import { link, loanPage, productLink, navigate, type Route } from '../../lib/router'
import { LoanTermsTable } from './LoanTermsTable'

export function LoansPage({ page, param, hash }: Route) {
  const { t, lang } = useApp()
  const single = page === 'navIndividual'
  const type = single ? 'individual' : 'group'
  const list = products.filter((p) => p.type === type)
  const product = findProduct(param('product'))
  const selected = product?.type === type ? product : list[0]
  const currentPage = loanPage(type)
  const section = param('section')
  return (
    <>
      <SubHero
        title={t[page]}
        lead={single ? t.subLead : t.groupLead}
        art={single ? 'art-hero-individual' : 'art-hero-group'}
        tabs={[
          [t.subChoose, link(currentPage), !section],
          [t.eligibility, link(currentPage, { section: 'terms' }), section === 'terms'],
          [t.subDocuments, link(currentPage, { section: 'documents' }), section === 'documents'],
          [t.comparison, link('navGroup', { section: 'comparison' }), section === 'comparison'],
        ]}
      />
      <div className="ibk-wrap ibk-section--last">
        <section className="ibk-section">
          <h2 className="ibk-section__title">{t.subChoose}</h2>
          <ul className="ibk-loan-grid">
            {list.map((p) => (
              <li key={p.id}>
                <button
                  className="ibk-loan-card"
                  aria-pressed={p === selected}
                  onClick={() => {
                    const target = productLink(p)
                    if (p === selected && target === hash)
                      document.getElementById('detail')?.scrollIntoView({ block: 'nearest' })
                    else navigate(target)
                  }}
                >
                  <Icon className="ibk-ico" name={p.icon} />
                  <strong>{p.name[lang]}</strong>
                </button>
              </li>
            ))}
          </ul>
          <div id="detail" className="ibk-detail-panel" aria-live="polite">
            <div>
              <h3>{selected.name[lang]}</h3>
              <p>{selected.description[lang]}</p>
              <ul>
                {selected.uses.map((item) => (
                  <li key={item.en}>{item[lang]}</li>
                ))}
              </ul>
            </div>
            <a
              className="ibk-pill ibk-pill--solid"
              href={link('commonCalculator', { type, product: selected.id })}
            >
              {t.calculate}
            </a>
          </div>
        </section>
        <div className="ibk-tables ibk-section" id="terms">
          <section>
            <h2 className="ibk-section__title">{t.subTerms}</h2>
            <LoanTermsTable type={type} />
          </section>
          <section>
            <h2 className="ibk-section__title">{t.subCriteria}</h2>
            <ol className="checklist">
              {criteria(type).map((item) => (
                <li key={item.id}>
                  {item.text[lang]}
                  {single && item.staffExempt && <small> ({exemption[lang]})</small>}
                </li>
              ))}
            </ol>
          </section>
        </div>
        <section className="ibk-section" id="documents">
          <h2 className="ibk-section__title">{t.subDocuments}</h2>
          <p className="ibk-section__lead">{t.applicable}</p>
          <ol className="checklist">
            {documents.map((d) => (
              <li key={d.en}>{d[lang]}</li>
            ))}
          </ol>
        </section>
        {!single && (
          <section id="comparison" className="ibk-section">
            <h2 className="ibk-section__title">{t.comparison}</h2>
            <LoanTermsTable />
          </section>
        )}
        <a className="ibk-pill end-link" href={link('navBranches')}>
          {t.subApply}
        </a>
      </div>
    </>
  )
}
