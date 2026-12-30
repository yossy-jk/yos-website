'use client'
import formStyles from './ContactForm.module.css'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import FurnitureConversationBooking from './FurnitureConversationBooking'
import { sendEnquiry } from '@/lib/enquiry'
import { trackConversion } from '@/lib/analytics'
import { markAcceptedFurnitureEnquiry } from '@/lib/audience-runtime'

const SERVICES = [
  'Leasing',
  'Buying',
  'FitOut',
  'Furniture',
  'Cleaning',
  'Business Communications',
  'Office Plant Hire',
  'Electrical Test & Tag',
  'Office Fire Compliance',
  'Office First Aid Compliance',
  'Not sure',
] as const

type Service = typeof SERVICES[number]
type ContactFields = {
  name: string
  company: string
  email: string
  phone: string
  service: Service | ''
  message: string
}
type ContactErrors = Partial<Record<keyof ContactFields, string>>

const SERVICE_ALIASES: Record<string, Service> = {
  lease: 'Leasing',
  leasing: 'Leasing',
  'tenant-representation': 'Leasing',
  buy: 'Buying',
  buying: 'Buying',
  'buyers-agency': 'Buying',
  fitout: 'FitOut',
  'fit-out': 'FitOut',
  furniture: 'Furniture',
  cleaning: 'Cleaning',
  communications: 'Business Communications',
  'business-communications-newcastle': 'Business Communications',
  'office-plant-hire': 'Office Plant Hire',
  'office-plant-hire-newcastle': 'Office Plant Hire',
  'electrical-test-and-tag': 'Electrical Test & Tag',
  'office-electrical-test-and-tag': 'Electrical Test & Tag',
  'office-fire-compliance': 'Office Fire Compliance',
  'office-first-aid-compliance': 'Office First Aid Compliance',
  unsure: 'Not sure',
  'not-sure': 'Not sure',
}

function resolveService(requested?: string): Service | '' {
  const normalised = requested?.trim().toLowerCase()
  if (!normalised) return ''
  return SERVICE_ALIASES[normalised] ?? SERVICES.find(item => item.toLowerCase() === normalised) ?? ''
}

/**
 * Contact form with confirmed direct YOS inbox delivery.
 */
export default function ContactForm({ initialService, entryPage, fixedService = false, serviceLabel, formName = 'contact_enquiry', furnitureProjectQualification = false, projectStage, submitLabel = 'Send Message →', messagePlaceholder = "Tell us what you're working on..." }: {
  initialService?: string
  entryPage?: string
  fixedService?: boolean
  serviceLabel?: string
  formName?: 'contact_enquiry' | 'furniture_conversation'
  furnitureProjectQualification?: boolean
  projectStage?: string
  submitLabel?: string
  messagePlaceholder?: string
}) {
  const [showServices, setShowServices] = useState(!resolveService(initialService))
  const [receipt, setReceipt] = useState<{ preview?: boolean; reference?: string }>({})
  const [sent, setSent] = useState(false)
  const receiptRef = useRef<HTMLDivElement>(null)
  const submissionLocked = useRef(false)
  useEffect(() => {
    if (sent) receiptRef.current?.focus()
  }, [sent])
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [honey, setHoney] = useState('')
  const [projectNeed, setProjectNeed] = useState('')
  const [fields, setFields] = useState<ContactFields>({
    name: '', company: '', email: '', phone: '', service: resolveService(initialService), message: '',
  })
  const [errors, setErrors] = useState<ContactErrors>({})

  const set = <K extends keyof typeof fields>(k: K) => (v: (typeof fields)[K]) => {
    setFields(p => ({ ...p, [k]: v }))
    setErrors(p => ({ ...p, [k]: undefined }))
  }

  const validate = () => {
    const e: ContactErrors = {}
    if (!fields.name.trim()) e.name = 'Required'
    if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) e.email = 'Valid email required'
    if (!fields.service) e.service = 'Choose the service you need'
    setErrors(e)
    const valid = Object.keys(e).length === 0
    if (!valid) {
      const firstInvalid = (['name', 'email', 'service'] as const).find(key => e[key])
      window.requestAnimationFrame(() => {
        if (firstInvalid) document.getElementById(`contact-${firstInvalid}`)?.focus()
      })
    }
    return valid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submissionLocked.current) return
    if (!validate()) return
    submissionLocked.current = true
    setSubmitting(true)
    setSubmitError('')

    const result = await sendEnquiry({
      name: fields.name, company: fields.company, email: fields.email,
      phone: fields.phone, message: [furnitureProjectQualification && projectStage ? `Furniture project stage: ${projectStage}` : '', furnitureProjectQualification && projectNeed ? `Furniture project help: ${projectNeed}` : '', fields.message].filter(Boolean).join('\n\n'), entryPage,
      source: `Contact Form - ${fields.service}`, _honey: honey,
    })
    setSubmitting(false)
    const emailAccepted = result.ok
    if (emailAccepted) {
      if (!result.preview && fields.service === 'Furniture') markAcceptedFurnitureEnquiry()
      if (!result.preview) trackConversion('generate_lead', {
        service: fields.service,
        form_name: formName,
        entry_page: entryPage,
        email_delivery: emailAccepted,
      })
      setReceipt(result)
      setSent(true)
    } else {
      submissionLocked.current = false
      setSubmitError('We could not confirm delivery. Please try again or call (02) 4092 0733.')
    }
  }

  if (sent) {
    return (
      <div ref={receiptRef} tabIndex={-1} role="status" className="contact-receipt" style={{ scrollMarginTop: '10rem' }}>
        <p className="text-action-teal font-black text-lg mb-2">{receipt.preview ? 'Preview completed.' : 'Message received.'}</p>
        <p className="text-charcoal font-light text-sm">{receipt.preview ? 'This preview has not sent an email.' : 'Thank you. The YOS team will review what you need and contact you about the next step.'}</p>
        {receipt.reference && <p className="contact-reference">Enquiry reference: {receipt.reference}</p>}
        {formName === 'furniture_conversation' && <FurnitureConversationBooking entryPage={entryPage} compact />}
        <p style={{ marginTop: 16 }}>Need to add something? <a href="tel:0240920733">Call (02) 4092 0733</a>{receipt.reference ? ' and quote your reference.' : '.'}</p>
      </div>
    )
  }

  const inputClass = (err?: string) => [
    'w-full border outline-none transition-colors font-light',
    'focus:border-teal', formStyles.field,
    err ? 'border-red-400' : 'border-gray-200 hover:border-gray-300',
  ].join(' ')
  const labelClass = 'block text-near-black font-semibold mb-2 ' + formStyles.label

  return (
    <form onSubmit={handleSubmit} noValidate className="contact-enquiry-form flex flex-col gap-4">
      <p className="contact-form-help">{fields.service ? `Enquiring about ${fixedService && serviceLabel ? serviceLabel : fields.service}.` : 'Choose the service you need, or select Not sure.'} Your name and email are required. Business name, phone and message are optional.</p>
      {/* Honeypot. hidden from real users, filled by bots */}
      <input type="text" name="_honey" value={honey} onChange={e => setHoney(e.target.value)} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className={labelClass}>Your name <span className="text-teal">*</span></label>
          <input id="contact-name" name="name" type="text" value={fields.name} onChange={e => set('name')(e.target.value)}
            placeholder="Jane Smith" autoComplete="name"
            required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputClass(errors.name)} />
          {errors.name && <p id="contact-name-error" role="alert" className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>Email <span className="text-teal">*</span></label>
          <input id="contact-email" name="email" type="email" value={fields.email} onChange={e => set('email')(e.target.value)}
            placeholder="jane@company.com.au" autoComplete="email"
            required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputClass(errors.email)} />
          {errors.email && <p id="contact-email-error" role="alert" className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-company" className={labelClass}>Business name <span className="font-normal">(optional)</span></label>
          <input id="contact-company" name="company" type="text" value={fields.company} onChange={e => set('company')(e.target.value)}
            placeholder="Acme Pty Ltd" autoComplete="organization"
            className={inputClass()} />
        </div>
        <div>
          <label htmlFor="contact-phone" className={labelClass}>Phone <span className="font-normal">(optional)</span></label>
          <input id="contact-phone" name="phone" type="tel" value={fields.phone} onChange={e => set('phone')(e.target.value)}
            placeholder="0400 000 000" autoComplete="tel"
            className={inputClass()} />
        </div>
      </div>

      {!(fixedService && resolveService(initialService)) && <div>
        {!showServices && fields.service && <div className="contact-service-summary"><span>Service: <strong>{fields.service}</strong></span><button id="contact-service-change" type="button" onClick={() => { setShowServices(true); window.requestAnimationFrame(() => document.getElementById('contact-service')?.focus()) }} aria-expanded={false}>Change service</button></div>}
        {showServices && <>
        <fieldset id="contact-service" tabIndex={-1} aria-describedby={errors.service ? 'contact-service-error' : undefined} className="outline-none">
          <legend className={labelClass}>What do you need? <span className="text-teal">*</span></legend>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map(service => {
              const selected = fields.service === service
              return (
                <button key={service} type="button" aria-pressed={selected}
                  onClick={() => { set('service')(service); setShowServices(false); window.requestAnimationFrame(() => document.getElementById('contact-service-change')?.focus()) }}
                  className={`min-h-[44px] rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${selected ? 'border-near-black bg-near-black text-white' : 'border-gray-300 bg-white text-near-black hover:border-teal'}`}>
                  {service}
                </button>
              )
            })}
          </div>
          {errors.service && <p id="contact-service-error" role="alert" className="text-red-500 text-xs mt-1">{errors.service}</p>}
        </fieldset>
        </>}
      </div>}
      <input type="hidden" name="service" value={fields.service} />
      {furnitureProjectQualification && <div><label htmlFor="contact-project-need" className={labelClass}>What would help most? <span className="font-normal">(optional)</span></label><select id="contact-project-need" name="projectNeed" value={projectNeed} onChange={event => setProjectNeed(event.target.value)} className={inputClass()}><option value="">Choose, or tell us when we talk</option><option>Space planning and layout</option><option>Choosing suitable furniture</option><option>Furniture project coordination</option><option>Help with several of these</option></select></div>}

      <div>
        <label htmlFor="contact-message" className={labelClass}>Anything else we should know? <span className="text-readable-grey font-normal">(optional)</span></label>
        <textarea id="contact-message" name="message" value={fields.message} onChange={e => set('message')(e.target.value)}
          rows={4} placeholder={messagePlaceholder}
          aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={inputClass() + ' ' + formStyles.message} />
        {errors.message && <p id="contact-message-error" role="alert" className="text-red-500 text-xs mt-1">{errors.message}</p>}
      </div>

      {submitError && <p role="alert" className="text-red-600 text-sm font-semibold">{submitError}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto self-start justify-center bg-teal text-white font-black text-sm tracking-widest uppercase px-8 py-4 rounded-lg hover:bg-dark-teal transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[56px] inline-flex items-center gap-2"
      >
        {submitting ? (
          <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-sm animate-spin" />Sending…</>
        ) : submitLabel}
      </button>

      <p className="text-readable-grey text-xs">
        We use these details to respond to your enquiry. <Link href="/privacy">Read our privacy policy</Link>.
      </p>
    </form>
  )
}
