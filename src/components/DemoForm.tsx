import { useId, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { useApp } from '../app/AppContext'
import { isValidPhone } from '../lib/format'
import type { ApplicationPayload, InquiryPayload, SubmissionResult } from '../services/submissions'

type Props =
  | { application?: false; onSubmit: (payload: InquiryPayload) => Promise<SubmissionResult> }
  | {
      application: true
      jobId: ApplicationPayload['jobId']
      onSubmit: (payload: ApplicationPayload) => Promise<SubmissionResult>
    }

type Field = keyof InquiryPayload
type Errors = Partial<Record<Field, 'errRequired' | 'errEmail' | 'errPhone'>>
function validate(field: HTMLInputElement | HTMLTextAreaElement) {
  const value = field.value.trim()
  if (!value) return 'errRequired'
  if (field.type === 'tel' && !isValidPhone(value)) return 'errPhone'
  if (
    field.type === 'email' &&
    (!field.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
  )
    return 'errEmail'
}

export function DemoForm(props: Props) {
  const { t } = useApp()
  const { application } = props
  const prefix = useId()
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'pending' | 'failed' | 'done'>('idle')
  const pending = status === 'pending'
  const pendingFocus = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null)
  const confirmation = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    pendingFocus.current?.focus()
    pendingFocus.current = null
  }, [errors])

  useLayoutEffect(() => {
    if (status === 'done') confirmation.current?.focus()
  }, [status])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const invalid: Errors = {}
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      'input,textarea'
    )) {
      const error = validate(field)
      if (error) {
        invalid[field.name as Field] = error
        pendingFocus.current ??= field
      }
    }
    setErrors(invalid)
    if (pendingFocus.current) {
      setStatus('idle')
      return
    }
    const data = new FormData(form)
    const read = (name: Field) => String(data.get(name)).trim()
    const contact = { name: read('name'), phone: read('phone'), email: read('email') }
    setStatus('pending')
    try {
      const result = props.application
        ? await props.onSubmit({ ...contact, jobId: props.jobId, motivation: read('message') })
        : await props.onSubmit({ ...contact, subject: read('subject'), message: read('message') })
      setStatus(result.ok ? 'done' : 'failed')
    } catch {
      setStatus('failed')
    }
  }
  function field(name: Field, maxLength: number, type?: 'tel' | 'email') {
    const error = errors[name]
    const id = prefix + '-' + name
    const attrs = {
      name,
      maxLength,
      required: true,
      readOnly: pending,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? id : undefined,
    }
    return (
      <div className="form-field">
        <label>
          {application && name === 'message' ? t.motivation : t[name]}
          {name === 'message' ? <textarea {...attrs} rows={4} /> : <input {...attrs} type={type} />}
        </label>
        {error && (
          <span className="field-error" id={id}>
            {t[error]}
          </span>
        )}
      </div>
    )
  }
  if (status === 'done')
    return (
      <div className="confirmation" role="status" tabIndex={-1} ref={confirmation}>
        <h3>{application ? t.applied : t.sent}</h3>
        <p>{t.formNote}</p>
        <button className="ibk-pill" onClick={() => setStatus('idle')}>
          {t.again}
        </button>
      </div>
    )
  return (
    <form
      className="demo-form"
      noValidate
      autoComplete="off"
      onSubmit={submit}
      onChange={(event) => {
        const input = event.target
        if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
          const name = input.name as Field
          if (errors[name]) setErrors({ ...errors, [name]: validate(input) })
        }
      }}
    >
      <h2 className="ibk-section__title">{application ? t.apply : t.inquiry}</h2>
      <p>{t.formNote}</p>
      {field('name', 100)}
      {field('phone', 32, 'tel')}
      {field('email', 254, 'email')}
      {!application && field('subject', 160)}
      {field('message', 3000)}
      {Object.values(errors).some(Boolean) && (
        <p className="error" role="alert">
          {t.invalid}
        </p>
      )}
      {status === 'failed' && (
        <p className="error" role="alert">
          {t.submitFailed}
        </p>
      )}
      <button className="ibk-pill ibk-pill--solid" disabled={pending}>
        {application ? t.submit : t.send}
      </button>
    </form>
  )
}
