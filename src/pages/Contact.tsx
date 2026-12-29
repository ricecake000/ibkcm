import { useState } from 'react'
import { Modal, SubHero, useApp } from '../components/shared'
import { office, regions } from '../data/branches'
import { jobs } from '../data/jobs'
import { link } from '../lib/router'

function DemoForm({ application = false }: { application?: boolean }) {
  const { t } = useApp()
  const [done, setDone] = useState(false)
  const [invalid, setInvalid] = useState(false)
  if (done) return <div className="confirmation" role="status">
    <h3>{application ? t.applied : t.sent}</h3><p>{t.formNote}</p>
    <button className="ibk-pill" onClick={() => { setDone(false); setInvalid(false) }}>{t.again}</button>
  </div>
  return <form className="demo-form" noValidate autoComplete="off" onSubmit={e => {
    e.preventDefault()
    const form = e.currentTarget
    const bad = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input,textarea')].find(el => {
      if (!el.value.trim() || !el.validity.valid) return true
      if (el.type === 'tel') return !/^\+?[\d ()-]+$/.test(el.value.trim()) || !/^\d{7,15}$/.test(el.value.replace(/\D/g, ''))
      return el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)
    })
    if (bad) { setInvalid(true); bad.focus(); return }
    setDone(true)
  }}>
    <h2 className="ibk-section__title">{application ? t.apply : t.inquiry}</h2>
    <p>{t.formNote}</p>
    <label>{t.name}<input name="name" required maxLength={100} /></label>
    <label>{t.phone}<input type="tel" name="phone" required maxLength={32} /></label>
    <label>{t.email}<input type="email" name="email" required maxLength={254} /></label>
    {!application && <label>{t.subject}<input name="subject" required maxLength={160} /></label>}
    <label>{application ? t.motivation : t.message}<textarea name="message" rows={4} maxLength={3000} required /></label>
    {invalid && <p className="error" role="alert">{t.invalid}</p>}
    <button className="ibk-pill ibk-pill--solid">{application ? t.submit : t.send}</button>
  </form>
}
function MapCard() {
  const { t } = useApp()
  return <figure className="map">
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
        <circle cy="-46" r="12" fill="white" /><circle cy="-46" r="7" fill="#F58220" />
      </g>
      <g fontSize="15" fontWeight="600" fill="#184773">
        <text x="135" y="88" textAnchor="end">{t.tower}</text>
        <text x="372" y="30" textAnchor="middle">{t.lake}</text>
        <text transform="translate(224 147) rotate(67)">{t.map}</text>
        <text x="94" y="249" textAnchor="middle">{t.township}</text>
      </g>
    </svg>
    <figcaption>{t.location}</figcaption>
  </figure>
}
export function Contact() {
  const { t, lang } = useApp()
  return <>
    <SubHero title={t.utilContact} lead={office.address[lang]} art="art-careers-branch" />
    <div className="ibk-wrap ibk-section ibk-section--last ibk-tables">
      <section className="contact-info">
        <h2 className="ibk-section__title">{office.name[lang]}</h2>
        <MapCard />
        <address>{office.address[lang]}<br />{office.hours[lang]}<br />
          <a href="tel:+959883004290">{office.phone}</a><br />
          <a href={'mailto:' + office.email}>{office.email}</a>
        </address>
        <a className="ibk-pill" href={link('navBranches')}>{t.commonFinder}</a>
      </section>
      <DemoForm />
    </div>
  </>
}

export function Careers() {
  const { t, lang } = useApp()
  const [job, select] = useState<typeof jobs[number]>()
  function info(item: typeof jobs[number]) {
    const places = item.areas.map(region => regions[region][lang]).join(' · ')
    return <div className="job-info">
      <p><b>{t.station}</b> {places} {item.role === 'risk' && office.name[lang]}</p>
      <p><b>{t.posts}</b> {item.posts}　<b>{t.deadline}</b> <time>{item.deadline}</time></p>
    </div>
  }
  return <>
    <SubHero title={t.navCareers} lead={t.cardJoin} art="art-careers" />
    <section className="ibk-wrap ibk-section ibk-section--last">
      <h2 className="ibk-section__title">{t.positions}</h2>
      {jobs.map(item => <div className="ibk-loan-detail" key={item.deadline}>
        <div><h3>{t[item.role]}</h3>{info(item)}</div>
        <button className="ibk-pill" onClick={() => select(item)}>{t.details}</button>
      </div>)}
    </section>
    {job && <Modal title={t[job.role]} close={() => select(undefined)}>
      {info(job)}<p className="prose">{job.detail[lang]}</p>
      <DemoForm application />
    </Modal>}
  </>
}
