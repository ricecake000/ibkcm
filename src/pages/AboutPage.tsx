import { useApp } from '../app/AppContext'
import { SubHero } from '../components/layout/SubHero'
import { company, message, policies, timeline } from '../data/company'
import { link, type Route } from '../lib/router'

export function AboutPage({ param }: Route) {
  const { t, lang } = useApp()
  const tab = param('tab') === 'ceo' ? 'ceo' : param('tab') === 'heritage' ? 'heritage' : 'history'
  return (
    <>
      <SubHero
        title={t.navAbout}
        lead={t.aboutDesc}
        art="art-about"
        tabs={(['history', 'heritage', 'ceo'] as const).map((key) => [
          t[key],
          link('navAbout', { tab: key }),
          key === tab,
        ])}
      />
      <section className="ibk-section ibk-wrap ibk-section--last">
        <h2 className="ibk-section__title">{t[tab]}</h2>
        {tab === 'history' && (
          <>
            <p className="prose">{company.story[lang]}</p>
            <div className="vision">
              {(['philosophy', 'vision'] as const).map((key) => (
                <div key={key}>
                  <h3>{company[key][lang]}</h3>
                  <p>{company[key === 'vision' ? 'visionText' : 'philosophyText'][lang]}</p>
                </div>
              ))}
            </div>
            <h2 className="ibk-section__title">{company.strategy[lang]}</h2>
            <div className="strategy">
              {policies.map(([heading, ...items]) => (
                <section key={heading.en}>
                  <h3>{heading[lang]}</h3>
                  {items.map((item) => (
                    <p key={item.en}>{item[lang]}</p>
                  ))}
                </section>
              ))}
            </div>
          </>
        )}
        {tab === 'heritage' && (
          <ol className="timeline">
            {timeline.map(([heading, copy]) => (
              <li key={heading.en}>
                <h3>{heading[lang]}</h3>
                <p>{copy[lang]}</p>
              </li>
            ))}
          </ol>
        )}
        {tab === 'ceo' && (
          <div className="letter">
            {message.map((item) => (
              <p key={item.en} className="prose">
                {item[lang]}
              </p>
            ))}
            <strong>{company.signature[lang]}</strong>
          </div>
        )}
      </section>
    </>
  )
}
