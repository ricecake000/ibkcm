import { useApp } from '../app/AppContext'
import { DemoForm } from '../components/DemoForm'
import { SubHero } from '../components/layout/SubHero'
import { office } from '../data/branches'
import { link } from '../lib/router'
import { submitInquiry } from '../services/submissions'

function ContactMap() {
  const { t } = useApp()
  return (
    <figure className="map">
      <svg viewBox="0 0 460 270" role="img" aria-label={t.location}>
        <rect width="460" height="270" fill="#E7F0F7" />
        <path d="M15 95L140 50 161 108 33 155Z M284 217L398 171 442 270H310Z" fill="#BCE8D1" />
        <path d="M280 0H460V145Q400 175 384 110T340 76Q275 112 280 0" fill="#95D4F8" />
        <g fill="none" stroke="white" strokeWidth="10">
          <path d="M-10 100L284 -5 M-10 177L367 41 M64 0L172 270 M-20 262L480 92 M348 119L408 280 M263 173L221 270" />
          <path d="M142 -20L269 290" strokeWidth="27" />
        </g>
        <path d="M142 -20L269 290" stroke="#0082C1" strokeWidth="4" />
        <g transform="translate(173 124)">
          <path d="M0 0Q-28 -28 -28 -46a28 28 0 1 1 56 0Q28 -28 0 0" fill="#004CA5" />
          <circle cy="-46" r="12" fill="white" />
          <circle cy="-46" r="7" fill="#F58220" />
        </g>
        <g fontSize="15" fontWeight="600" fill="#184773">
          <text x="135" y="88" textAnchor="end">
            {t.tower}
          </text>
          <text x="372" y="30" textAnchor="middle">
            {t.lake}
          </text>
          <text transform="translate(224 147) rotate(67)">{t.map}</text>
          <text x="94" y="249" textAnchor="middle">
            {t.township}
          </text>
        </g>
      </svg>
      <figcaption>{t.location}</figcaption>
    </figure>
  )
}

export function ContactPage() {
  const { t, lang } = useApp()
  return (
    <>
      <SubHero title={t.utilContact} lead={office.address[lang]} art="art-careers-branch" />
      <div className="ibk-wrap ibk-section ibk-section--last ibk-tables">
        <section className="contact-info">
          <h2 className="ibk-section__title">{office.name[lang]}</h2>
          <ContactMap />
          <address>
            {office.address[lang]}
            <br />
            {office.hours[lang]}
            <br />
            <a href={'tel:' + office.phoneDial}>{office.phone}</a>
            <br />
            <a href={'mailto:' + office.email}>{office.email}</a>
          </address>
          <a className="ibk-pill" href={link('navBranches')}>
            {t.commonFinder}
          </a>
        </section>
        <DemoForm onSubmit={submitInquiry} />
      </div>
    </>
  )
}
