import { useState } from 'react'
import { useApp } from '../app/AppContext'
import { DemoForm } from '../components/DemoForm'
import { Modal } from '../components/Dialog'
import { SubHero } from '../components/layout/SubHero'
import { office, regions } from '../data/branches'
import { jobs, type Job } from '../data/jobs'
import { submitApplication } from '../services/submissions'

export function CareersPage() {
  const { t, lang } = useApp()
  const [job, select] = useState<Job>()
  function info(item: Job) {
    const places = item.areas.map((region) => regions[region][lang]).join(' · ')
    return (
      <div className="job-info">
        <p>
          <b>{t.station}</b> {places} {item.role === 'risk' && office.name[lang]}
        </p>
        <p>
          <b>{t.posts}</b> {item.posts}
          {'\u3000'}
          <b>{t.deadline}</b> <time>{item.deadline}</time>
        </p>
      </div>
    )
  }
  return (
    <>
      <SubHero title={t.navCareers} lead={t.cardJoin} art="art-careers" />
      <section className="ibk-wrap ibk-section ibk-section--last">
        <h2 className="ibk-section__title">{t.positions}</h2>
        {jobs.map((item) => (
          <div className="ibk-detail-panel" key={item.id}>
            <div>
              <h3>{t[item.role]}</h3>
              {info(item)}
            </div>
            <button className="ibk-pill" onClick={() => select(item)}>
              {t.details}
            </button>
          </div>
        ))}
      </section>
      {job && (
        <Modal title={t[job.role]} close={() => select(undefined)}>
          {info(job)}
          <p className="prose">{job.detail[lang]}</p>
          <DemoForm application jobId={job.id} onSubmit={submitApplication} />
        </Modal>
      )}
    </>
  )
}
