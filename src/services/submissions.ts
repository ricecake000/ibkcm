import type { Job } from '../data/jobs'

type ContactDetails = { name: string; email: string; phone: string }
export type InquiryPayload = ContactDetails & { subject: string; message: string }
export type ApplicationPayload = ContactDetails & { jobId: Job['id']; motivation: string }
export type SubmissionResult = { ok: true; mode: 'demo'; referenceId: string } | { ok: false }

let sequence = 0
function demoConfirmation(): SubmissionResult {
  return { ok: true, mode: 'demo', referenceId: 'demo-' + ++sequence }
}

/** Replace the demo result with a fetch POST to the inquiry endpoint. */
export async function submitInquiry(payload: InquiryPayload): Promise<SubmissionResult> {
  void payload
  return demoConfirmation()
}

/** Replace the demo result with a fetch POST to the job application endpoint. */
export async function submitApplication(payload: ApplicationPayload): Promise<SubmissionResult> {
  void payload
  return demoConfirmation()
}
