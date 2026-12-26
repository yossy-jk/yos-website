'use client'
import { postEnquiry } from '@/lib/enquiry'
import ToolGuide from '@/components/ToolGuide'
import { ORGANIZATION_SCHEMA } from '@/lib/site-schema'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import ContentBreadcrumbs from '@/components/ContentBreadcrumbs'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { CheckIcon } from '@/components/Icons'
import {
  FITOUT_RATES as RATES,
  calculateFitoutEstimate as calcEstimate,
  type FitoutInputs as Inputs,
  type FitoutTier as Tier,
} from '@/lib/fitout-estimate'

const STEPS = [
  { id: 'intro',       title: 'Fitout Cost Estimator',   subtitle: 'Indicative planning allowances, not a quote. All figures ex GST.' },
  { id: 'service',     title: 'What are you after?',     subtitle: 'Furniture only or a full turnkey fitout?' },
  { id: 'space',       title: 'Tell us about the space',  subtitle: 'Floor area and building type' },
  { id: 'shell',       title: 'What is the space now?',  subtitle: 'Cold shell or warm shell - this changes the estimate significantly' },
  { id: 'quality',     title: 'What quality level?',     subtitle: 'Define the specification alongside shell condition and services' },
  { id: 'wkstype',     title: 'Workstation type',         subtitle: 'Fixed or adjustable - different cost, different feel' },
  { id: 'workstations',title: 'Workstations and meeting rooms', subtitle: 'Your day-to-day workspace needs' },
  { id: 'spaces',      title: 'Additional spaces',       subtitle: 'Kitchen, reception, AV and tech' },
  { id: 'result',      title: 'Your estimate',           subtitle: 'Based on the tool’s planning assumptions' },
]
function fmt(n: number) {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 }).format(n)
}
const SCHEMA = {
  "@context": "https://schema.org",
  "@type": 'WebPage',
  "name": "Office Fitout Cost Estimator | Your Office Space",
  "description": "Explore an indicative office fitout budget using the tool’s planning assumptions. Confirm the scope and project-specific quotes before committing.",
  "url": "https://www.yourofficespace.au/resources/fitout-estimator",

  isAccessibleForFree: true,
  "provider": ORGANIZATION_SCHEMA,
  "spatialCoverage": { "@type": "Country", "name": "Australia" },
}
export default function FitoutEstimatorPage() {
  const [step, setStep] = useState(0)
  const [hasResult, setHasResult] = useState(false)
  const [storedEstimate, setStoredEstimate] = useState<ReturnType<typeof calcEstimate>>(null)
  const [stepError, setStepError] = useState('')
  const [reportName, setReportName] = useState('')
  const [reportEmail, setReportEmail] = useState('')
  const [reportState, setReportState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [reportMessage, setReportMessage] = useState('')
  const [reportPreview, setReportPreview] = useState(false)
  const [inputs, setInputs] = useState<Inputs>({
    fitoutType: '', sqm: '', shellCondition: 'warm', tier: '', workstationType: '', desks: '', meetingRooms: '1',
    hasKitchen: false, hasReception: false, hasAV: false,
    buildingType: '', timeframe: '',
  })
  const [lastShellStep, setLastShellStep] = useState(1)
  const stepHeadingRef = useRef<HTMLHeadingElement>(null)
  const resultHeadingRef = useRef<HTMLHeadingElement>(null)
  const previousStepRef = useRef(step)
  const previousHasResultRef = useRef(hasResult)

  useEffect(() => {
    if (previousStepRef.current !== step) {
      stepHeadingRef.current?.focus()
      previousStepRef.current = step
    }
  }, [step])

  useEffect(() => {
    if (!previousHasResultRef.current && hasResult) {
      const heading = resultHeadingRef.current
      heading?.focus()
      heading?.scrollIntoView({ block: 'center' })
    }
    previousHasResultRef.current = hasResult
  }, [hasResult])

  const set = (k: keyof Inputs, v: string | boolean) => setInputs(prev => ({ ...prev, [k]: v }))
  const isFurnitureOnly = inputs.fitoutType === 'furniture-only'
  // Furniture path: 0→1→2→3(Quality)→4(Wkstype)→5(WksQty)→6(Spaces)→7(Result)
  // Turnkey path:   0→1→2→3(Shell)→4(Quality)→5(Wkstype)→6(WksQty)→7(Spaces)→8(Result)
  const maxStep = isFurnitureOnly ? 7 : 8
  const getBack = (cur: number) => {
    if (cur === 0) return -1 // intro - no back
    if (cur === 1) return 0  // service type → intro
    if (cur === 2) return 1   // space → service type
    if (cur === 3) return 2   // shell → space
    if (cur === 4) return isFurnitureOnly ? 2 : 3   // quality: furn→space, turnkey→shell
    if (cur === 5) return 4   // wkstype → quality
    if (cur === 6) return 5   // wksqty → wkstype
    if (cur === 7) return 6   // spaces → wksqty
    return 0
  }
  const canProceed = () => {
    if (step === 0) return true
    if (step === 1) return !!inputs.fitoutType
    if (step === 2) return !!inputs.sqm && parseFloat(inputs.sqm) > 0
    if (step === 3) return true  // Shell always valid - warm is default
    if (step === 4) return !!inputs.tier
    if (step === 5) return !!inputs.workstationType
    if (step === 6) return !!inputs.desks && parseInt(inputs.desks) > 0
    return true
  }
  const estimate = calcEstimate(inputs)
  const progress = step === 0 ? 0 : ((step - 1) / (maxStep - 1)) * 100
  const stepCount = maxStep  // last content step number (1-indexed for display)
  const resultStep = maxStep  // "Show my estimate" advances to this step to trigger result block

  async function submitReport(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!storedEstimate || !reportName.trim() || !reportEmail.trim()) return

    setReportState('sending')
    setReportMessage('')

    try {
      const response = await postEnquiry('/api/fitout-report', {
          name: reportName,
          email: reportEmail,
          fitoutType: inputs.fitoutType,
          sqm: inputs.sqm,
          tier: inputs.tier,
          shellCondition: inputs.shellCondition,
          workstationType: inputs.workstationType,
          desks: inputs.desks,
          meetingRooms: inputs.meetingRooms,
          hasKitchen: inputs.hasKitchen,
          hasReception: inputs.hasReception,
          hasAV: inputs.hasAV,
          source: 'fitout-estimator',
        })
      const result = await response.json().catch(() => ({})) as { ok?: boolean; preview?: boolean; error?: string; message?: string }
      if (!response.ok || result.ok !== true) throw new Error(result.error || 'We could not confirm report delivery. Please try again or call (02) 4092 0733.')

      setReportPreview(result.preview === true)
      setReportState('sent')
      setReportMessage(result.message || (result.preview ? 'Preview completed. No email was sent.' : 'Your report has been sent. Check your inbox.'))
    } catch (error) {
      setReportState('error')
      setReportMessage(error instanceof Error ? error.message : 'We could not send the report right now.')
    }
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Nav />

      <main id="main-content" tabIndex={-1}>
      <div className="min-h-screen bg-near-black" style={{ paddingTop: 'clamp(5rem,12vw,9rem)' }}>
        {/* Progress bar */}
        {step > 0 && (
          <div className="fixed top-16 md:top-20 left-0 right-0 z-40 h-0.5 bg-white/10">
            <div className="h-full bg-teal transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        )}
        <div className="flex-1 max-w-screen-xl mx-auto w-full"
          style={{ paddingLeft: 'clamp(1.5rem,8vw,10rem)', paddingRight: 'clamp(1.5rem,8vw,10rem)', paddingTop: 'clamp(4rem,8vw,7rem)', paddingBottom: 'clamp(5rem,10vw,8rem)' }}>
          <ContentBreadcrumbs section="Resources" sectionPath="/resources" title="Fitout estimator" path="/resources/fitout-estimator" />
          {/* Step header - shown only inside the estimator, above the form */}
          <div style={{ marginBottom: '3.5rem' }}>
            {step === 0 ? (
              <>
                <div className="inline-flex items-center gap-2 border border-teal/30" style={{ padding: '0.4rem 1rem', marginBottom: '1.75rem' }}>
                  <span className="bg-teal rounded-sm" style={{ width: '0.35rem', height: '0.35rem' }} />
                  <span className="text-teal font-semibold uppercase tracking-[0.3em]" style={{ fontSize: '0.65rem' }}>Free Tool</span>
                </div>
                <h1 ref={stepHeadingRef} tabIndex={-1} className="text-white font-black uppercase leading-tight tracking-tight outline-none"
                  style={{ fontSize: 'clamp(1.75rem,4vw,3.5rem)', marginBottom: '1.25rem' }}>
                  Fitout Cost Estimator
                </h1>
                <p className="text-white/55 font-light" style={{ fontSize: '0.95rem', lineHeight: 1.85, maxWidth: '36rem' }}>
                  Indicative planning allowances, not a quote. Estimate office fitout cost from floor area, shell condition, specification and selected furniture or room allowances. The result uses this tool’s model assumptions, not live Newcastle trade quotes or a complete project budget. All figures are ex GST; confirm exclusions and project-specific pricing before committing.
                </p>
              </>
            ) : (
              <>
                <p className="text-white/30 font-light" style={{ fontSize: '0.75rem', letterSpacing: '0.15em', marginBottom: '1rem' }}>
                  Step <span className="text-teal font-semibold">{step}</span> <span className="text-white/20">/</span> {stepCount}
                </p>
                <h1 ref={stepHeadingRef} tabIndex={-1} className="text-white font-black uppercase leading-tight tracking-tight outline-none"
                  style={{ fontSize: 'clamp(1.75rem,4vw,3.5rem)', marginBottom: '0.75rem' }}>
                  {step < STEPS.length ? STEPS[step].title : 'Your Estimate'}
                </h1>
                <p className="text-white/40 font-light" style={{ fontSize: '0.95rem', lineHeight: 1.85, maxWidth: '36rem' }}>
                  {step < STEPS.length ? STEPS[step].subtitle : 'Based on the tool’s planning assumptions'}
                </p>
              </>
            )}
          </div>
          {/* ── STEP 0: INTRO ── */}
          {step === 0 && (
            <div className="max-w-2xl">
              <h2 id="fitout-cost-answer" className="text-white font-bold text-2xl mb-4">How much does an office fit out cost?</h2>
              <p className="text-white/60 font-light leading-relaxed" style={{ fontSize: '1.05rem', lineHeight: 1.85, marginBottom: '1.5rem' }}>
                There is no single price for an office fitout without a defined scope. Start with floor area, warm or cold shell condition, the intended specification, workstation quantities and selected rooms or extras. This estimator combines its stored planning allowances with your selections and contingency to show an indicative range excluding GST. It does not use live trade quotes or establish your final project cost.
              </p>
              <p className="text-white/60 font-light leading-relaxed mb-8">
                To estimate your own office, choose furniture only or a turnkey planning scope below. Check the breakdown for gaps or double counting, then confirm the actual building condition, services, approvals, professional fees and exclusions with the project team. Read the <Link href="/blog/commercial-fitout-cost-newcastle-2026" className="text-teal underline">Newcastle fitout cost guide</Link> for benchmark context and scope comparisons. Results are available without an email address.
              </p>
              <aside aria-label="Understand your fitout budget" className="border border-white/20 rounded-lg p-5 mb-8 text-white/80 leading-relaxed">
                <p>Use $/m² as a guide. Furniture, mechanical services and other scope differences can substantially change the rate. This tool cannot assess building services or replace a coordinated design and project-specific budget.</p>
                <Link href="/blog/commercial-fitout-cost-newcastle-2026" className="text-white underline font-semibold inline-block mt-3">Compare Newcastle fitout costs, shells and finish levels</Link>
              </aside>
              <div className="grid grid-cols-1 sm:grid-cols-3" style={{ gap: '1.25rem', marginBottom: '3.5rem' }}>
                {[
                  { num: '01', label: '5 quick questions' },
                  { num: '02', label: 'Detailed breakdown' },
                  { num: '03', label: 'Based on real projects' },
                ].map(f => (
                  <div key={f.label} className="border border-white/10 bg-white/[0.03]" style={{ padding: '1.75rem 1.5rem', borderRadius: '0.75rem' }}>
                    <p className="text-teal font-black" style={{ fontSize: '0.65rem', letterSpacing: '0.2em', marginBottom: '0.625rem' }}>{f.num}</p>
                    <p className="text-white/70 font-medium" style={{ fontSize: '0.875rem', lineHeight: 1.5 }}>{f.label}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => setStep(1)}
                className="bg-teal text-white font-bold hover:bg-dark-teal transition-colors inline-flex items-center justify-center uppercase tracking-[0.14em] min-h-[52px] w-full sm:w-auto"
                style={{ padding: '1.25rem 3.5rem', fontSize: '0.72rem', borderRadius: '0.5rem' }}>
                Start estimator →
              </button>
            </div>
          )}
          {/* ── STEP 1: SERVICE TYPE ── */}
          {step === 1 && (
            <div className="max-w-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '1.25rem', marginBottom: '3.5rem' }}>
                {[
                  {
                    key: 'furniture-only' as const,
                    icon: (
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style={{ flexShrink: 0 }}>
                        <rect x="4" y="14" width="20" height="2" rx="1" fill="currentColor" />
                        <rect x="7" y="8" width="14" height="6" rx="1" fill="currentColor" opacity="0.7" />
                        <rect x="6" y="16" width="2" height="8" rx="1" fill="currentColor" />
                        <rect x="20" y="16" width="2" height="8" rx="1" fill="currentColor" />
                      </svg>
                    ),
                    label: 'Furniture only',
                    body: 'Desks, chairs, storage, meeting tables. We supply and install. No construction involved.',
                  },
                  {
                    key: 'turnkey' as const,
                    icon: (
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style={{ flexShrink: 0 }}>
                        <rect x="3" y="12" width="22" height="14" rx="1.5" stroke="currentColor" strokeWidth="2" fill="none" />
                        <polyline points="3,12 14,4 25,12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
                        <rect x="10" y="18" width="8" height="8" rx="1" fill="currentColor" opacity="0.6" />
                      </svg>
                    ),
                    label: 'Turnkey fitout',
                    body: 'Include construction, services and furniture allowances in the planning range. Appointed contractors price and carry out construction.',
                  },
                ].map(opt => (
                  <button key={opt.key} onClick={() => set('fitoutType', opt.key)}
                    aria-pressed={inputs.fitoutType === opt.key}
                    className={`text-left border transition-all duration-150 ${inputs.fitoutType === opt.key ? 'border-teal bg-teal/8' : 'border-white/12 bg-white/3 hover:border-white/25'}`}
                    style={{ padding: '1.75rem', borderRadius: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', marginBottom: '1rem' }}>
                      <span className={inputs.fitoutType === opt.key ? 'text-teal' : 'text-white/40'} style={{ transition: 'color 0.15s', display: 'flex' }}>{opt.icon}</span>
                      <span className={`w-3 h-3 rounded-sm flex-shrink-0 mt-0.5 ${inputs.fitoutType === opt.key ? 'bg-teal' : 'bg-white/20'}`} />
                    </div>
                    <p className="text-white font-black uppercase" style={{ fontSize: '0.95rem', marginBottom: '0.625rem' }}>{opt.label}</p>
                    <p className="text-white/50 font-light" style={{ fontSize: '0.875rem', lineHeight: 1.65 }}>{opt.body}</p>
                  </button>
                ))}
              </div>
              <div className="flex items-center" style={{ gap: '1.5rem' }}>
                <button onClick={() => setStep(2)} disabled={!canProceed()}
                  className={`font-bold transition-all ${canProceed() ? 'bg-teal text-white hover:bg-dark-teal' : 'bg-white/10 text-white/30 cursor-not-allowed'}`}
                  style={{ padding: '1.1rem 3rem', fontSize: '0.72rem', borderRadius: '0.5rem', minWidth: '12rem', minHeight: '52px' }}>
                  Next →
                </button>
                <button onClick={() => setStep(getBack(1))} className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: '0.82rem', letterSpacing: '0.05em' }}>← Back</button>
              </div>
            </div>
          )}
          {/* ── STEP 2: SPACE ── */}
          {step === 2 && (
            <div className="max-w-2xl">
              <div className="flex flex-col" style={{ gap: '3rem', marginBottom: '3.5rem' }}>
                {/* Floor area */}
                <div>
                  <label htmlFor="fitout-area" className="block text-white/70 font-semibold" style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                    Floor area (m2) <span className="text-teal">*</span>
                  </label>
                  <input
                    id="fitout-area" aria-describedby="fitout-area-hint" type="number" min="1" placeholder="e.g. 250"
                    value={inputs.sqm}
                    onChange={e => set('sqm', e.target.value)}
                    className="w-full max-w-xs bg-white/8 text-white border border-white/15 focus:border-teal outline-none font-light placeholder:text-white/25 transition-colors"
                    style={{ padding: '1rem 1.25rem', fontSize: '1.15rem', borderRadius: '0.5rem', display: 'block', marginBottom: '0.75rem' }}
                  />
                  <p id="fitout-area-hint" className="text-white/30" style={{ fontSize: '0.78rem', lineHeight: 1.6 }}>The net lettable area (NLA) of the space you are fitting out</p>
                </div>
                {/* Building type */}
                <div>
                  <label className="block text-white/70 font-semibold" style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>Building type</label>
                  <div className="flex flex-wrap" style={{ gap: '0.75rem' }}>
                    {['A-Grade', 'B-Grade', 'C-Grade / Industrial', 'Tenancy in a retail centre'].map(t => (
                      <button key={t} onClick={() => set('buildingType', t)}
                        className={`font-medium border transition-colors ${inputs.buildingType === t ? 'border-teal bg-teal/10 text-white' : 'border-white/15 text-white/55 hover:border-white/30 hover:text-white'}`}
                        style={{ padding: '0.75rem 1.25rem', fontSize: '0.85rem', borderRadius: '0.5rem' }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Timeframe */}
                <div>
                  <label className="block text-white/70 font-semibold" style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>Timeframe</label>
                  <div className="flex flex-wrap" style={{ gap: '0.75rem' }}>
                    {['ASAP (under 3 months)', '3-6 months', '6-12 months', 'Planning ahead (12m+)'].map(t => (
                      <button key={t} onClick={() => set('timeframe', t)}
                        className={`font-medium border transition-colors ${inputs.timeframe === t ? 'border-teal bg-teal/10 text-white' : 'border-white/15 text-white/55 hover:border-white/30 hover:text-white'}`}
                        style={{ padding: '0.75rem 1.25rem', fontSize: '0.85rem', borderRadius: '0.5rem' }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ gap: '1.5rem' }}>
                <button onClick={() => setStep(isFurnitureOnly ? 4 : 3)} disabled={!canProceed()}
                  className={`font-bold transition-all ${canProceed() ? 'bg-teal text-white hover:bg-dark-teal' : 'bg-white/10 text-white/30 cursor-not-allowed'}`}
                  style={{ padding: '1.1rem 3rem', fontSize: '0.72rem', borderRadius: '0.5rem', minWidth: '12rem', minHeight: '52px' }}>
                  Next →
                </button>
                <button onClick={() => getBack(1) >= 0 ? setStep(getBack(1)) : undefined} className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: '0.82rem', letterSpacing: '0.05em' }}>← Back</button>
              </div>
            </div>
          )}
          {/* ── STEP 3: SHELL CONDITION (turnkey only) ── */}
          {step === 3 && (
            <div className="max-w-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '1.25rem', marginBottom: '3.5rem' }}>
                <button onClick={() => set('shellCondition', 'cold')}
                  className={`text-left border transition-all duration-150 ${inputs.shellCondition === 'cold' ? 'border-teal bg-teal/8' : 'border-white/12 bg-white/3 hover:border-white/25'}`}
                  style={{ padding: '1.75rem', borderRadius: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                    <span className={`w-3 h-3 rounded-sm flex-shrink-0 mt-0.5 ${inputs.shellCondition === 'cold' ? 'bg-teal' : 'bg-white/20'}`} />
                  </div>
                  <p className="text-white font-black uppercase" style={{ fontSize: '0.95rem', marginBottom: '0.625rem' }}>Cold shell</p>
                  <p className="text-white/50 font-light leading-relaxed" style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
                    More tenancy infrastructure or finishes may need to be installed. Confirm ceilings, services connections and the landlord handover scope before relying on the allowance.
                  </p>
                </button>
                <button onClick={() => set('shellCondition', 'warm')}
                  className={`text-left border transition-all duration-150 ${inputs.shellCondition === 'warm' ? 'border-teal bg-teal/8' : 'border-white/12 bg-white/3 hover:border-white/25'}`}
                  style={{ padding: '1.75rem', borderRadius: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                    <span className={`w-3 h-3 rounded-sm flex-shrink-0 mt-0.5 ${inputs.shellCondition === 'warm' ? 'bg-teal' : 'bg-white/20'}`} />
                  </div>
                  <p className="text-white font-black uppercase" style={{ fontSize: '0.95rem', marginBottom: '0.625rem' }}>Warm shell</p>
                  <p className="text-white/50 font-light leading-relaxed" style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
                    Some base-building services or finishes are assumed to be available for reuse. Confirm their condition and suitability for the proposed layout and headcount.
                  </p>
                </button>
              </div>
              <div className="flex items-center" style={{ gap: '1.5rem' }}>
                <button onClick={() => setStep(4)}
                  className="bg-teal text-white font-bold hover:bg-dark-teal transition-colors inline-flex items-center justify-center uppercase tracking-[0.14em] min-h-[52px]"
                  style={{ padding: '1.25rem 3.5rem', fontSize: '0.72rem', borderRadius: '0.5rem' }}>
                  Next →
                </button>
                <button onClick={() => getBack(3) >= 0 ? setStep(getBack(3)) : undefined} className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: '0.82rem', letterSpacing: '0.05em' }}>← Back</button>
              </div>
            </div>
          )}
          {/* ── STEP 4: QUALITY ── */}
          {step === 4 && (
            <div className="max-w-3xl">
              <div className="grid grid-cols-1 mb-10" style={{ gap: '1rem' }}>
                {(['basic', 'mid', 'premium'] as Tier[]).map(key => {
                  const r = RATES[inputs.fitoutType === 'furniture-only' ? 'furniture-only' : inputs.shellCondition === 'cold' ? 'turnkey-cold' : 'turnkey-warm'][key]
                  return (
                    <button key={key} onClick={() => set('tier', key)}
                      className={`text-left border transition-all duration-150 ${inputs.tier === key ? 'border-teal bg-teal/8' : 'border-white/12 bg-white/3 hover:border-white/25'}`}
                      style={{ padding: '1.75rem', borderRadius: '0.75rem' }}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className={`w-3 h-3 rounded-sm flex-shrink-0 ${inputs.tier === key ? 'bg-teal' : 'bg-white/20'}`} />
                            <span className="text-white font-black uppercase" style={{ fontSize: '1rem' }}>{r.label}</span>
                          </div>
                          <p className="text-white/50 font-light leading-relaxed" style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
                            {key === 'basic' && 'Functional specification using standard products. Confirm durability, operational needs and the actual scope.'}
                            {key === 'mid' && 'Considered materials and workplace features. Technology and room allowances depend on your selections and confirmed scope.'}
                            {key === 'premium' && 'High-specification. Premium materials, integrated technology, architectural design. Makes a clear statement.'}
                          </p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-white/40 font-light" style={{ fontSize: '0.7rem', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>
                            {key === 'basic' && 'Entry level'}
                            {key === 'mid' && 'Considered specification'}
                            {key === 'premium' && 'High specification'}
                          </p>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
              <p className="text-white/25 font-light mb-8" style={{ fontSize: '0.78rem' }}>Your model estimate for the listed allowances and selected extras will be shown at the end. Other project costs may still be required.</p>
              <div className="flex items-center" style={{ gap: '1.5rem' }}>
                <button onClick={() => setStep(5)} disabled={!canProceed()}
                  className={`font-bold transition-all ${canProceed() ? 'bg-teal text-white hover:bg-dark-teal' : 'bg-white/10 text-white/30 cursor-not-allowed'}`}
                  style={{ padding: '1.1rem 3rem', fontSize: '0.72rem', borderRadius: '0.5rem', minWidth: '12rem', minHeight: '52px' }}>
                  Next →
                </button>
                <button onClick={() => setStep(getBack(4))} className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: '0.82rem', letterSpacing: '0.05em' }}>← Back</button>
              </div>
            </div>
          )}
          {/* ── STEP 5: WORKSTATION TYPE ── */}
          {step === 5 && (
            <div className="max-w-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '1.25rem', marginBottom: '3.5rem' }}>
                <button onClick={() => set('workstationType', 'fixed')}
                  className={`text-left border transition-all duration-150 ${inputs.workstationType === 'fixed' ? 'border-teal bg-teal/8' : 'border-white/12 bg-white/3 hover:border-white/25'}`}
                  style={{ padding: '1.75rem', borderRadius: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                    <span className={`w-3 h-3 rounded-sm flex-shrink-0 mt-0.5 ${inputs.workstationType === 'fixed' ? 'bg-teal' : 'bg-white/20'}`} />
                  </div>
                  <p className="text-white font-black uppercase" style={{ fontSize: '0.95rem', marginBottom: '0.625rem' }}>Fixed height</p>
                  <p className="text-white/50 font-light leading-relaxed" style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
                    Standard static desking. Reliable, lower cost. Right for teams who primarily sit at their desks.
                  </p>
                </button>
                <button onClick={() => set('workstationType', 'eha')}
                  className={`text-left border transition-all duration-150 ${inputs.workstationType === 'eha' ? 'border-teal bg-teal/8' : 'border-white/12 bg-white/3 hover:border-white/25'}`}
                  style={{ padding: '1.75rem', borderRadius: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                    <span className={`w-3 h-3 rounded-sm flex-shrink-0 mt-0.5 ${inputs.workstationType === 'eha' ? 'bg-teal' : 'bg-white/20'}`} />
                  </div>
                  <p className="text-white font-black uppercase" style={{ fontSize: '0.95rem', marginBottom: '0.625rem' }}>Electric height adjustable</p>
                  <p className="text-white/50 font-light leading-relaxed" style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
                    Sit-stand capability. The tool applies a higher workstation allowance for this selection; confirm the actual desk specification and supplier pricing.
                  </p>
                </button>
              </div>
              <div className="flex items-center" style={{ gap: '1.5rem' }}>
                <button onClick={() => setStep(6)} disabled={!canProceed()}
                  className={`font-bold transition-all ${canProceed() ? 'bg-teal text-white hover:bg-dark-teal' : 'bg-white/10 text-white/30 cursor-not-allowed'}`}
                  style={{ padding: '1.1rem 3rem', fontSize: '0.72rem', borderRadius: '0.5rem', minWidth: '12rem', minHeight: '52px' }}>
                  Next →
                </button>
                <button onClick={() => getBack(5) >= 0 ? setStep(getBack(5)) : undefined} className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: '0.82rem', letterSpacing: '0.05em' }}>← Back</button>
              </div>
            </div>
          )}
          {/* ── STEP 6: WORKSTATIONS & MEETINGS ── */}
          {step === 6 && (
            <div className="max-w-xl">
              <div className="flex flex-col" style={{ gap: '3rem', marginBottom: '3.5rem' }}>
                {/* Workstations */}
                <div>
                  <label htmlFor="fitout-desks" className="block text-white/70 font-semibold" style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                    Number of workstations <span className="text-teal">*</span>
                  </label>
                  <input id="fitout-desks" aria-describedby="fitout-desks-hint" type="number" min="0" placeholder="e.g. 20"
                    value={inputs.desks} onChange={e => set('desks', e.target.value)}
                    className="w-full max-w-xs bg-white/8 text-white border border-white/15 focus:border-teal outline-none font-light placeholder:text-white/25 transition-colors"
                    style={{ padding: '1rem 1.25rem', fontSize: '1.15rem', borderRadius: '0.5rem', display: 'block', marginBottom: '0.75rem' }}
                  />
                  <p id="fitout-desks-hint" className="text-white/30" style={{ fontSize: '0.78rem', lineHeight: 1.6 }}>Includes the selected workstation and seating allowances. Confirm specifications and supplier quotes for your project.</p>
                </div>
                {/* Meeting rooms */}
                <div>
                  <p id="fitout-meeting-label" className="block text-white/70 font-semibold" style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
                    Meeting rooms
                  </p>
                  <div role="group" aria-labelledby="fitout-meeting-label" className="flex flex-wrap" style={{ gap: '0.75rem', marginBottom: '0.875rem' }}>
                    {['0', '1', '2', '3', '4+'].map(n => (
                      <button key={n} aria-pressed={inputs.meetingRooms === (n === '4+' ? '4' : n)} onClick={() => set('meetingRooms', n === '4+' ? '4' : n)}
                        className={`font-bold border transition-colors w-14 ${inputs.meetingRooms === (n === '4+' ? '4' : n) ? 'border-teal bg-teal/10 text-white' : 'border-white/15 text-white/50 hover:border-white/30 hover:text-white'}`}
                        style={{ padding: '0.85rem', fontSize: '1rem' }}>
                        {n}
                      </button>
                    ))}
                  </div>

                </div>
              </div>
              <div className="flex items-center" style={{ gap: '1.5rem' }}>
                <button onClick={() => setStep(7)} disabled={!canProceed()}
                  className={`font-bold transition-all ${canProceed() ? 'bg-teal text-white hover:bg-dark-teal' : 'bg-white/10 text-white/30 cursor-not-allowed'}`}
                  style={{ padding: '1.1rem 3rem', fontSize: '0.72rem', borderRadius: '0.5rem', minWidth: '12rem', minHeight: '52px' }}>
                  Next →
                </button>
                <button onClick={() => setStep(getBack(6))} className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: '0.82rem', letterSpacing: '0.05em' }}>← Back</button>
              </div>
            </div>
          )}
          {/* ── STEP 7: ADDITIONAL SPACES ── */}
          {step === 7 && (
            <div className="max-w-xl">
              <div className="flex flex-col" style={{ gap: '1.25rem', marginBottom: '3.5rem' }}>
                {[
                  ...(isFurnitureOnly ? [] : [{ key: 'hasKitchen' as const, label: 'Kitchen / breakout area', desc: 'Benchtop, sink, appliances, storage' }]),
                  ...(isFurnitureOnly ? [] : [{ key: 'hasReception' as const, label: 'Reception area', desc: 'Entry desk, feature wall, visitor seating' }]),
                  { key: 'hasAV' as const, label: 'AV & integrated technology', desc: 'Screens, conferencing, cabling and control' },
                ].map(item => (
                  <button key={item.key} onClick={() => set(item.key, !inputs[item.key])}
                    aria-pressed={Boolean(inputs[item.key])}
                    className={`text-left flex items-center justify-between border transition-all ${inputs[item.key] ? 'border-teal bg-teal/8' : 'border-white/12 bg-white/3 hover:border-white/25'}`}
                    style={{ padding: '1.5rem 1.75rem', borderRadius: '0.75rem' }}>
                    <div className="flex items-center" style={{ gap: '1.5rem' }}>
                      <span className={`w-5 h-5 border-2 flex-shrink-0 flex items-center justify-center transition-all ${inputs[item.key] ? 'border-teal bg-teal' : 'border-white/30'}`}>
                        {inputs[item.key] && <CheckIcon />}
                      </span>
                      <div>
                        <p className="text-white font-semibold" style={{ fontSize: '0.95rem' }}>{item.label}</p>
                        <p className="text-white/40 font-light" style={{ fontSize: '0.78rem' }}>{item.desc}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex items-center" style={{ gap: '1.5rem' }}>
                <button onClick={() => {
                  const result = calcEstimate(inputs)
                  if (!result) { setStepError('Please fill in all required fields above.'); return }
                  setStepError('')
                  setStoredEstimate(result)
                  setStep(maxStep)
                  setHasResult(true)
                }}
                  className="bg-teal text-white font-bold hover:bg-dark-teal transition-colors inline-flex items-center justify-center uppercase tracking-[0.14em] min-h-[52px] w-full sm:w-auto"
                  style={{ padding: '1.25rem 3.5rem', fontSize: '0.72rem', borderRadius: '0.5rem' }}>
                  Show my estimate →
                </button>
                {stepError && <p style={{ color: '#FF6B6B', fontSize: '0.82rem', marginTop: '0.75rem' }}>{stepError}</p>}
                <button onClick={() => getBack(7) >= 0 ? setStep(getBack(7)) : undefined} className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: '0.82rem', letterSpacing: '0.05em' }}>← Back</button>
              </div>
            </div>
          )}
          {/* ── RESULT, always visible once generated ── */}
          {(step >= maxStep || hasResult) && hasResult && inputs.tier && storedEstimate && (
            <div className="max-w-2xl">
            {/* Back button */}
            {step > maxStep && getBack(step) >= 0 && (
              <button onClick={() => setStep(getBack(step))}
                className="text-white/40 hover:text-white/70 transition-colors font-light mb-8"
                style={{ fontSize: '0.82rem', letterSpacing: '0.05em', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                ← Back
              </button>
            )}
            {/* Estimate header */}
            <div style={{ marginBottom: '2.5rem' }}>
              <p className="text-teal font-semibold uppercase tracking-[0.3em] mb-3" style={{ fontSize: '0.65rem' }}>
                {inputs.sqm}m2 &nbsp;·&nbsp; {RATES['turnkey-warm'][inputs.tier as Tier]?.label ?? inputs.tier} &nbsp;·&nbsp; {isFurnitureOnly ? 'Furniture only' : (inputs.shellCondition === 'cold' ? 'Cold shell' : 'Warm shell')}
              </p>
              <h2
                ref={resultHeadingRef}
                tabIndex={-1}
                aria-label={`Your estimated fitout cost: ${fmt(storedEstimate!.totalLow)} to ${fmt(storedEstimate!.totalHigh)}`}
                className="text-white font-black uppercase leading-none tracking-tight mb-3 outline-none"
                style={{ fontSize: 'clamp(2.75rem,6vw,5.5rem)', lineHeight: 1, scrollMarginTop: '7rem' }}
              >
                {fmt(storedEstimate!.totalLow)} - {fmt(storedEstimate!.totalHigh)}
              </h2>
              <p className="text-white/45 font-light" style={{ fontSize: '0.875rem', lineHeight: 1.75 }}>
                {fmt(storedEstimate!.perSqm.low)} - {fmt(storedEstimate!.perSqm.high)} per m2 &nbsp;·&nbsp; Ex GST &nbsp;·&nbsp; {Math.round((RATES[isFurnitureOnly ? 'furniture-only' : (inputs.shellCondition === 'cold' ? 'turnkey-cold' : 'turnkey-warm')][inputs.tier as Tier]?.contingency ?? 0) * 100)}% contingency included
              </p>
            </div>
            {/* Inputs summary */}
            <div style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', overflow: 'hidden', marginBottom: '1.25rem' }}>
              <div style={{ padding: '0.875rem 1.75rem', background: 'rgba(1,167,163,0.06)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <p className="text-teal font-semibold uppercase tracking-[0.2em]" style={{ fontSize: '0.6rem' }}>Your brief</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0' }}>
                {[
                  { label: 'Fitout type', value: isFurnitureOnly ? 'Furniture only' : (inputs.shellCondition === 'cold' ? 'Cold shell' : 'Warm shell') },
                  { label: 'Area', value: `${inputs.sqm}m2` },
                  { label: 'Workstations', value: `${inputs.desks} desk${parseInt(inputs.desks) !== 1 ? 's' : ''}` },
                  { label: 'Desk type', value: inputs.workstationType === 'eha' ? 'EHA (standing)' : 'Standard' },
                  ...(!isFurnitureOnly ? [{ label: 'Meeting rooms', value: `${inputs.meetingRooms} room${parseInt(inputs.meetingRooms) !== 1 ? 's' : ''}` }] : []),
                  ...(inputs.hasKitchen ? [{ label: 'Kitchen', value: 'Included' }] : []),
                  ...(inputs.hasReception ? [{ label: 'Reception', value: 'Included' }] : []),
                  ...(inputs.hasAV ? [{ label: 'AV & tech', value: 'Included' }] : []),
                ].map(item => (
                  <div key={item.label} style={{ padding: '1rem 1.75rem', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
                    <p className="text-white/30 font-light uppercase tracking-wider mb-1" style={{ fontSize: '0.58rem' }}>{item.label}</p>
                    <p className="text-white font-semibold" style={{ fontSize: '0.85rem' }}>{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Cost breakdown table */}
            <div style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', overflow: 'hidden', marginBottom: '2rem' }}>
              {storedEstimate!.breakdown.map((row, i) => (
                <div key={i}
                  className={`flex justify-between items-center ${i < storedEstimate!.breakdown.length - 1 ? 'border-b border-white/8' : ''}`}
                  style={{ padding: '1.25rem 1.75rem', background: row.label.includes('Total') ? 'rgba(1,167,163,0.1)' : (row.label.includes('Contingency') ? 'rgba(255,255,255,0.02)' : 'transparent') }}>
                  <span className={`font-light ${row.label.includes('Contingency') ? 'text-white/35 font-semibold' : 'text-white/70'}`} style={{ fontSize: '0.9rem' }}>{row.label}</span>
                  <span className={`font-semibold ${row.label.includes('Total') ? 'text-teal' : (row.label.includes('Contingency') ? 'text-white/35' : 'text-white/85')}`} style={{ fontSize: '0.9rem' }}>
                    {fmt(row.low)} - {fmt(row.high)}
                  </span>
                </div>
              ))}
            </div>
            {/* Coverage note */}
            {storedEstimate!.coverageNote && (
              <p className="text-white/40 font-light mb-4" style={{ fontSize: '0.8rem', lineHeight: 1.7 }}>
                {storedEstimate!.coverageNote}
              </p>
            )}
            {/* Joinery note, furniture-only, informational, not included in total */}
            {storedEstimate!.joineryNote && (
              <p className="text-white/40 font-light mb-10" style={{ fontSize: '0.8rem', lineHeight: 1.7, fontStyle: 'font-semibold' }}>
                {storedEstimate!.joineryNote}
              </p>
            )}
            {/* Disclaimer */}
            <p className="text-white/30 font-light leading-relaxed mb-12" style={{ fontSize: '0.78rem', lineHeight: 1.85 }}>
              This range uses the tool’s stored planning allowances and your selections. It is not verified market evidence or a supplier quote. Confirm the site condition, inclusions, exclusions, timing and specialist inputs before relying on a project budget. All figures exclude GST.
            </p>
            <aside aria-label="Review your budget assumptions" className="border border-white/20 rounded-lg p-5 mb-8 text-white/80 leading-relaxed">
              <p>The total per m² combines the listed model allowances, selected extras and contingency. It is not a construction-only rate or a complete business-case budget. Check furniture and mechanical scope for gaps or double counting, then refine the design and pricing against your funding envelope.</p>
              <Link href="/blog/commercial-fitout-cost-newcastle-2026" className="text-white underline font-semibold inline-block mt-3">Read the Newcastle cost and business-case guide</Link>
            </aside>
            {/* Email capture, teaser summary, then email ask */}
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', padding: 'clamp(1.5rem,4vw,2.5rem)', marginBottom: '2rem' }}>
              <div style={{ width: '2.5rem', height: '3px', background: '#00B5A5', borderRadius: '2px', marginBottom: '1.25rem' }} />
              <h3 className="text-white font-black uppercase mb-4" style={{ fontSize: 'clamp(0.9rem,2vw,1.2rem)', letterSpacing: '-0.01em' }}>
                Here&apos;s the picture so far
              </h3>
              {/* Teaser summary */}
              <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '0.75rem', padding: '1.25rem 1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '1.5rem' }}>
                  <div>
                    <p className="text-white/30 font-light uppercase tracking-wider mb-1" style={{ fontSize: '0.58rem' }}>Total estimate</p>
                    <p className="text-white font-black" style={{ fontSize: 'clamp(1.1rem,3vw,1.5rem)', lineHeight: 1.1 }}>{fmt(storedEstimate!.totalLow)} - {fmt(storedEstimate!.totalHigh)}</p>
                  </div>
                  <div>
                    <p className="text-white/30 font-light uppercase tracking-wider mb-1" style={{ fontSize: '0.58rem' }}>Per m2</p>
                    <p className="text-white font-semibold" style={{ fontSize: '1rem' }}>{fmt(storedEstimate!.perSqm.low)} - {fmt(storedEstimate!.perSqm.high)}</p>
                  </div>
                  <div>
                    <p className="text-white/30 font-light uppercase tracking-wider mb-1" style={{ fontSize: '0.58rem' }}>Contingency</p>
                    <p className="text-white font-semibold" style={{ fontSize: '1rem' }}>{Math.round((RATES[isFurnitureOnly ? 'furniture-only' : (inputs.shellCondition === 'cold' ? 'turnkey-cold' : 'turnkey-warm')][inputs.tier as Tier]?.contingency ?? 0) * 100)}% included</p>
                  </div>
                </div>
              </div>
              <p className="text-white/50 font-light mb-5" style={{ fontSize: '0.85rem', lineHeight: 1.75, maxWidth: '34rem' }}>
                Add your email to receive a branded one-page report with the line-by-line breakdown, inclusions and next steps. Follow-up occurs only where you request it.
              </p>
              <form
                onSubmit={submitReport}
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '28rem' }}
              >
                <label htmlFor="fitout-report-name" className="text-white font-semibold">Your name</label>
                <input
                  id="fitout-report-name" type="text" name="name" placeholder="Your name" autoComplete="name"
                  value={reportName}
                  onChange={(event) => setReportName(event.target.value)}
                  required minLength={2} maxLength={100}
                  disabled={reportState === 'sending' || reportState === 'sent'}
                  style={{ background: 'rgba(255,255,255,0.06)', color: 'white', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '0.5rem', outline: 'none', padding: '0.875rem 1rem', fontSize: '16px', fontWeight: 300, width: '100%' }}
                />
                <label htmlFor="fitout-report-email" className="text-white font-semibold">Your work email</label>
                <input
                  id="fitout-report-email" type="email" name="email" placeholder="Your work email" autoComplete="email"
                  value={reportEmail}
                  onChange={(event) => setReportEmail(event.target.value)}
                  required maxLength={200}
                  disabled={reportState === 'sending' || reportState === 'sent'}
                  style={{ background: 'rgba(255,255,255,0.06)', color: 'white', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '0.5rem', outline: 'none', padding: '0.875rem 1rem', fontSize: '16px', fontWeight: 300, width: '100%' }}
                />
                <button type="submit" disabled={reportState === 'sending' || reportState === 'sent'}
                  style={{ background: reportState === 'sent' ? 'rgba(1,167,163,0.4)' : '#00B5A5', color: 'white', fontWeight: 800, fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', padding: '1rem 2.5rem', borderRadius: '0.5rem', border: 'none', cursor: reportState === 'sending' || reportState === 'sent' ? 'not-allowed' : 'pointer', minHeight: '48px', alignSelf: 'flex-start', transition: 'background 0.15s' }}>
                  {reportState === 'sending' ? 'Sending…' : reportState === 'sent' ? (reportPreview ? 'Preview completed' : 'Report sent') : 'Send me the full report →'}
                </button>
                {reportMessage && (
                  <p role="status" aria-live="polite" style={{ color: reportState === 'error' ? '#FF8A8A' : '#5FE3D5', fontSize: '0.82rem', lineHeight: 1.6 }}>
                    {reportMessage}
                  </p>
                )}
              </form>
            </div>
            {/* CTA, Book a consultation */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4" style={{ marginBottom: '1.5rem' }}>
              <a href="/office-fitout#fitout-enquiry"
                className="bg-teal text-white font-bold no-underline hover:bg-dark-teal transition-colors inline-flex items-center justify-center uppercase tracking-[0.14em]"
                style={{ padding: '1.25rem 3rem', fontSize: '0.7rem', borderRadius: '0.5rem', minHeight: '52px', whiteSpace: 'nowrap' }}>
                Book a Fitout Consultation &nbsp;→
              </a>
              <p className="text-white/30 font-light" style={{ fontSize: '0.78rem', lineHeight: 1.6, maxWidth: '20rem' }}>
                Discuss your scope, assumptions and the inputs needed for a project-specific budget.
              </p>
            </div>
            {/* Secondary link */}
            <Link href="/furniture"
              className="text-white/40 hover:text-white/70 no-underline transition-colors font-light"
              style={{ fontSize: '0.8rem', letterSpacing: '0.05em', display: 'inline-block', marginBottom: '3rem' }}>
              Explore office furniture support &rarr;
            </Link>
            {/* Start again */}
            <button onClick={() => { setStep(0); setInputs({ fitoutType: '', sqm: '', shellCondition: 'warm', tier: '', workstationType: '', desks: '', meetingRooms: '1', hasKitchen: false, hasReception: false, hasAV: false, buildingType: '', timeframe: '' }) }}
              className="block text-white/25 hover:text-white/50 transition-colors font-light"
              style={{ fontSize: '0.8rem', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
              ← Start again
            </button>
            </div>
          )}
        </div>
      </div>
          {/* ── SECTION 1: THE FITOUT PROCESS (dark) ── */}
          <section style={{ background: '#0A0A0A', paddingTop: '5rem', paddingBottom: '5rem' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: 'clamp(1.5rem,8vw,10rem)', paddingRight: 'clamp(1.5rem,8vw,10rem)' }}>
              {/* Section label */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <span className="bg-teal rounded-sm" style={{ width: '0.35rem', height: '0.35rem' }} />
                <span className="text-teal font-semibold uppercase tracking-[0.3em]" style={{ fontSize: '0.65rem' }}>How it works</span>
              </div>
              <h2 style={{ color: '#ffffff', fontWeight: 800, letterSpacing: '-0.01em', marginBottom: '4rem', fontSize: 'clamp(1.75rem,3.5vw,3rem)' }}>
                How a YOS fitout works
              </h2>
              {/* 4 process steps with connecting line */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', position: 'relative' }}>
                {[
                  { step: '01', title: 'Brief', body: "Tell us what you're trying to achieve. Floor plan, headcount, how your team works - we start with your needs, not a product catalogue." },
                  { step: '02', title: 'Scope', body: 'Identify the site information, design decisions and specialist advice needed. Confirm which responsibilities sit with YOS, your advisers and appointed contractors.' },
                  { step: '03', title: 'Compare', body: 'Compare scoped quotes, allowances, exclusions and dependencies. Agree fees and responsibilities before an engagement begins.' },
                  { step: '04', title: 'Coordinate', body: 'YOS coordinates the agreed client-side workstream through delivery and handover. Appointed contractors and specialists retain their own construction and technical responsibilities.' }
                ].map((s, i) => (
                  <div key={s.step} style={{ position: 'relative' }}>
                    {i < 3 && (
                      <div style={{ position: 'absolute', top: '1.8rem', right: '-1.5rem', width: '2.5rem', height: '1px', background: 'linear-gradient(to right, rgba(1,167,163,0.5), rgba(1,167,163,0.15))', zIndex: 1 }} aria-hidden="true" />
                    )}
                    <p style={{ color: '#00B5A5', fontWeight: 900, fontSize: '2.75rem', lineHeight: 1, marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>{s.step}</p>
                    <h3 style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.875rem' }}>{s.title}</h3>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.8 }}>{s.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          {/* ── SECTION 2: WORKPLACE INSPIRATION (illustrative gallery) ── */}
          <section style={{ background: '#0A0A0A', paddingTop: '0', paddingBottom: '5rem' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: 'clamp(1.5rem,8vw,10rem)', paddingRight: 'clamp(1.5rem,8vw,10rem)' }}>
              {/* Section label */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', paddingTop: '5rem' }}>
                <span className="bg-teal rounded-sm" style={{ width: '0.35rem', height: '0.35rem' }} />
                <span className="text-teal font-semibold uppercase tracking-[0.3em]" style={{ fontSize: '0.65rem' }}>Workplace inspiration</span>
              </div>
              <h2 style={{ color: '#ffffff', fontWeight: 800, letterSpacing: '-0.01em', marginBottom: '0.5rem', fontSize: 'clamp(1.75rem,3.5vw,3rem)' }}>
                Ideas for your workplace
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontWeight: 300, fontSize: '0.9rem', marginBottom: '3rem', lineHeight: 1.7 }}>
                Illustrative workplace images to discuss layout, furniture and finishes. These images are not YOS case studies.
              </p>
              {/* 2×3 project card grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '0' }}>
                {[
                  { src: '/images/furniture/space-wsi-openplan.jpg',  alt: 'Large open plan commercial office fitout',    label: 'Open Plan',          mood: 'Bright & Airy' },
                  { src: '/images/furniture/space-cogc-wide.jpg',     alt: 'Contemporary government office fitout',               label: 'Corporate',          mood: 'Clean & Modern' },
                  { src: '/images/furniture/space-pillowtalk-a.jpg',  alt: 'Vibrant collaborative workspace with lounge',          label: 'Collaborative',      mood: 'Warm & Energetic' },
                  { src: '/images/furniture/space-bendigo-wide.jpg',  alt: 'Premium large scale commercial fitout',               label: 'Premium Fitout',     mood: 'Bold & Executive' },
                  { src: '/images/furniture/space-liverpool-b.jpg',   alt: 'Civic office with breakout zones',                   label: 'Breakout Zones',     mood: 'Open & Social' },
                  { src: '/images/furniture/space-pillowtalk-b.jpg',  alt: 'Bright modern commercial interior with lounge',       label: 'Reception & Lounge', mood: 'Inviting & Relaxed' },
                ].map((img, i) => (
                  <div key={i}
                    style={{
                      background: '#131313', border: '1px solid #2A2A2A',
                      borderRadius: '0.75rem', overflow: 'hidden',
                      transition: 'border-color 0.3s ease',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#00B5A5' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2A2A2A' }}
                  >
                    {/* Image */}
                    <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '4/3', background: '#0e0e0e' }}>
                      <img
                        src={img.src}
                        alt={img.alt}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.03)' }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)' }}
                      />
                    </div>
                    {/* Text */}
                    <div style={{ padding: '1.25rem 1.5rem' }}>
                      <p style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.375rem' }}>
                        {img.label}
                      </p>
                      <p style={{ color: 'rgba(255,255,255,0.55)', fontWeight: 300, fontSize: '0.8rem' }}>
                        {img.mood}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {/* What was involved strip */}
              <div style={{ marginTop: '3rem', padding: '2rem 2.5rem', background: '#131313', border: '1px solid #2A2A2A', borderRadius: '0.75rem' }}>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 500, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>Scope items to discuss</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.875rem' }}>
                  {[
                    'Desk, chair and cable management requirements',
                    'Meeting room design and configuration',
                    'Joinery, shelving and storage options',
                    'Delivery, install and on-site management',
                  ].map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ color: '#00B5A5', fontSize: '1.1rem', lineHeight: 1, flexShrink: 0 }}>→</span>
                      <span style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 300, fontSize: '0.875rem', lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
          {/* ── SECTION 3: KNOWLEDGE / FAQ ── */}
          <section style={{ background: '#0D1117', paddingTop: '5rem', paddingBottom: '5rem' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: 'clamp(1.5rem,8vw,10rem)', paddingRight: 'clamp(1.5rem,8vw,10rem)' }}>
              {/* Section label */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <span className="bg-teal rounded-sm" style={{ width: '0.35rem', height: '0.35rem' }} />
                <span className="text-teal font-semibold uppercase tracking-[0.3em]" style={{ fontSize: '0.65rem' }}>Knowledge</span>
              </div>
              <h2 style={{ color: '#ffffff', fontWeight: 800, letterSpacing: '-0.01em', marginBottom: '3.5rem', fontSize: 'clamp(1.75rem,3.5vw,3rem)' }}>
                What affects fitout cost?
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {[
                  {
                    q: 'What site information affects the budget?',
                    a: "Check the actual premises condition, available services, access, intended use and landlord requirements with the appropriate advisers. A building-grade label alone does not establish the works or costs for your site."
                  },
                  {
                    q: "How should we plan the timeline?",
                    a: "Connect design decisions, approvals where needed, contractor inputs, supplier availability and handover responsibilities in one programme. Confirm dates against the actual scope and dependencies rather than relying on a generic lead time."
                  },
                ].map((item, i) => (
                  <div key={i} style={{ paddingLeft: '1.5rem', borderLeft: '2px solid #00B5A5' }}>
                    <h3 style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.875rem', lineHeight: 1.4 }}>{item.q}</h3>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85 }}>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

      <ToolGuide purpose="Develop an indicative FitOut budget before committing to a property or design." inputs="Floor area, project location, the intended fitout standard and scope selections." result="A planning estimate based on the assumptions shown. Building condition, compliance, design and procurement change the final cost." next="Discuss client-side FitOut project management" href="/office-fitout" />
</main>

      <Footer />
    </>
  )
}
