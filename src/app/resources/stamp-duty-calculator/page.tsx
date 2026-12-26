'use client'
import { ORGANIZATION_SCHEMA } from '@/lib/site-schema'

import { useState } from 'react'
import Link from 'next/link'
import ContentBreadcrumbs from '@/components/ContentBreadcrumbs'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FadeIn from '@/components/FadeIn'
import { ENQUIRY } from '@/lib/constants'

const SEC = { paddingTop: 'clamp(5rem,10vw,12rem)', paddingBottom: 'clamp(5rem,10vw,12rem)' }
const WRAP = { paddingLeft: 'clamp(1.5rem,8vw,10rem)', paddingRight: 'clamp(1.5rem,8vw,10rem)' }

function fmt(n: number) {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
}
function fmtPct(n: number) { return n.toFixed(3) + '%' }
function parseNum(s: string) { return /^\$?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(s.trim()) ? Number(s.trim().replace(/[$,]/g, '')) : 0 }

import { calculateStampDuty, DUTY_SOURCES, type DutyState as State, type DutyResult } from '@/lib/stamp-duty'

const STATE_NAMES: Record<State, string> = {
  NSW: 'New South Wales', VIC: 'Victoria', QLD: 'Queensland',
  WA: 'Western Australia', SA: 'South Australia', TAS: 'Tasmania',
  ACT: 'Australian Capital Territory', NT: 'Northern Territory',
}

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": 'WebPage',
  "name": "Commercial Stamp Duty Calculator Australia | Your Office Space",
  "description": "Calculate transfer duty on commercial property across all Australian states. 2026-27 general-rate estimates with state-specific exclusions.",
  "url": "https://www.yourofficespace.au/resources/stamp-duty-calculator",

  isAccessibleForFree: true,
  "provider": ORGANIZATION_SCHEMA,
  "spatialCoverage": { "@type": "Country", "name": "Australia" },
}

export default function StampDutyCalculatorPage() {
  const [selectedState, setSelectedState] = useState<State | ''>('')
  const [purchasePrice, setPurchasePrice] = useState('')
  const [specialStatus, setSpecialStatus] = useState<'unconfirmed' | 'general' | 'exempt'>('unconfirmed')
  const [result, setResult] = useState<DutyResult | null>(null)

  const priceNum = parseNum(purchasePrice)
  const needsStatus = selectedState === 'VIC' || selectedState === 'SA'
  const canCalc = !!selectedState && Number.isFinite(priceNum) && priceNum > 0 && priceNum <= 1e12 && (!needsStatus || specialStatus !== 'unconfirmed')

  function handleCalc() {
    if (!selectedState || !canCalc) return
    setResult(calculateStampDuty(selectedState, priceNum, specialStatus === 'exempt'))
  }

  function handleReset() {
    setResult(null)
    setPurchasePrice('')
    setSelectedState('')
    setSpecialStatus('unconfirmed')
  }

  const STATES: State[] = ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT']

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Nav />

      <main id="main-content" tabIndex={-1}>

      <div className="min-h-screen bg-near-black" style={{ paddingTop: 'clamp(6rem,14vw,10rem)' }}>
        <div className="max-w-screen-xl mx-auto" style={{ ...WRAP, paddingTop: 'clamp(4rem,8vw,6rem)', paddingBottom: 'clamp(5rem,10vw,9rem)' }}>

          <ContentBreadcrumbs section="Resources" sectionPath="/resources" title="Commercial stamp duty calculator" path="/resources/stamp-duty-calculator" />

          {/* Header */}
          <FadeIn>
            <div className="max-w-2xl" style={{ marginBottom: "clamp(3rem,6vw,5rem)" }}>
              <div className="inline-flex items-center gap-2 border border-teal/30 mb-6" style={{ padding: '0.4rem 1rem' }}>
                <span className="bg-teal rounded-sm" style={{ width: '0.35rem', height: '0.35rem' }} />
                <span className="text-teal font-semibold uppercase tracking-[0.3em]" style={{ fontSize: '0.65rem' }}>Free Tool</span>
              </div>
              <h1 className="text-white font-black uppercase leading-tight tracking-tight mb-6"
                style={{ fontSize: 'clamp(2rem,5vw,4rem)' }}>
                Stamp Duty Calculator
              </h1>
              <p className="text-white/80 font-light leading-relaxed" style={{ fontSize: '1rem', lineHeight: 1.75 }}>
                Estimate commercial property transfer duty using the 2026-27 general-rate assumptions checked on 26 December 2026. Enter the dutiable value confirmed with your solicitor, generally the higher of consideration and market value. This is a planning estimate, not an assessment.
              </p>
            </div>
          </FadeIn>

          {/* Calculator */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-start" style={{ gap: "clamp(2.5rem,6vw,5rem)" }}>

            {/* Inputs */}
            <FadeIn delay={60}>
              <p className="text-white/80 font-semibold uppercase tracking-[0.25em] mb-6" style={{ fontSize: '0.7rem' }}>Property details</p>

              <div className="flex flex-col" style={{ gap: '2.5rem' }}>
                {/* State */}
                <div>
                  <label className="block text-white/80 font-semibold" style={{ marginBottom: '0.875rem', fontSize: '0.82rem', letterSpacing: '0.04em' }}>
                    State / Territory <span className="text-teal">*</span>
                  </label>
                  <div className="grid grid-cols-4 gap-2" role="group" aria-label="State or territory">
                    {STATES.map(s => (
                      <button key={s} aria-pressed={selectedState === s} onClick={() => { setSelectedState(s); setSpecialStatus('unconfirmed'); setResult(null) }}
                        className={`font-bold border transition-colors text-center ${selectedState === s ? 'border-teal bg-teal/10 text-white' : 'border-white/15 text-white/80 hover:border-white/30 hover:text-white'}`}
                        style={{ padding: '0.65rem 0.5rem', fontSize: '0.88rem' }}>
                        {s}
                      </button>
                    ))}
                  </div>
                  {selectedState && (
                    <p className="text-white/80 mt-2 font-light" style={{ fontSize: '0.75rem' }}>{STATE_NAMES[selectedState]}</p>
                  )}
                </div>

                {/* Purchase price */}
                <div>
                  <label className="block text-white/80 font-semibold" style={{ marginBottom: '0.875rem', fontSize: '0.82rem', letterSpacing: '0.04em' }}>
                    Dutiable value ($) <span className="text-teal">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 font-light" style={{ fontSize: '1rem' }}>$</span>
                    <input aria-label="Dutiable value in Australian dollars" inputMode="decimal" type="text" value={purchasePrice} onChange={e => { setPurchasePrice(e.target.value); setResult(null) }}
                      placeholder="850,000"
                      className="w-full bg-white/8 text-white border border-white/15 focus:border-teal outline-none font-light placeholder:text-white/20 transition-colors"
                      style={{ padding: '0.9rem 1rem 0.9rem 2rem', fontSize: '1.1rem' }}
                    />
                  </div>
                </div>

                {needsStatus && <div>
                  <label htmlFor="duty-status" className="block text-white mb-3">{selectedState === 'VIC' ? 'Victorian commercial property tax status' : 'South Australian land classification'}</label>
                  <select id="duty-status" value={specialStatus} onChange={e => { setSpecialStatus(e.target.value as typeof specialStatus); setResult(null) }} className="w-full bg-near-black text-white border border-white/30 p-4">
                    <option value="unconfirmed">Select the status confirmed by your adviser</option>
                    <option value="general">{selectedState === 'VIC' ? 'General duty applies, no concession or exemption' : 'Not qualifying land, general rates apply'}</option>
                    <option value="exempt">{selectedState === 'VIC' ? 'Adviser confirms subsequent transaction exemption under CIPT' : 'Adviser confirms qualifying land exemption'}</option>
                  </select>
                  <p className="text-white/80 mt-3 text-sm">{selectedState === 'VIC' ? 'An entry transaction can still attract duty. This tool does not determine CIPT eligibility, regional concessions or annual property tax.' : 'Qualifying land generally excludes residential and primary production land. Do not select an exemption without checking the actual property.'}</p>
                </div>}

                <button onClick={handleCalc} disabled={!canCalc}
                  className={`font-bold transition-all ${canCalc ? 'bg-teal text-white hover:bg-dark-teal cursor-pointer' : 'bg-white/10 text-white/80 cursor-not-allowed'}`}
                  style={{ padding: '1.25rem 3rem', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', alignSelf: 'flex-start', borderRadius: '0.5rem' }}>
                  Calculate →
                </button>
              </div>
            </FadeIn>

            {/* Results */}
            <FadeIn delay={120}>
              {!result ? (
                <div className="border border-white/8 bg-white/3" style={{ padding: '2.5rem 2rem' }}>
                  <p className="text-white/80 font-light text-center" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
                    Select a state and enter a purchase price to calculate stamp duty.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-white/80 font-semibold uppercase tracking-[0.25em] mb-6" style={{ fontSize: '0.7rem' }}>
                    {selectedState}, {fmt(priceNum)}
                  </p>

                  {/* Key metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-teal/10 border border-teal/30" style={{ padding: '1.5rem 1.25rem' }}>
                      <p className="text-teal font-light mb-1 uppercase tracking-widest" style={{ fontSize: '0.65rem' }}>Stamp duty</p>
                      <p className="text-teal font-black leading-tight" style={{ fontSize: '1.6rem' }}>{fmt(result.duty)}</p>
                    </div>
                    <div className="bg-white/5 border border-white/8" style={{ padding: '1.5rem 1.25rem' }}>
                      <p className="text-white/80 font-light mb-1 uppercase tracking-widest" style={{ fontSize: '0.65rem' }}>Effective rate</p>
                      <p className="text-white font-black leading-tight" style={{ fontSize: '1.6rem' }}>{fmtPct(result.effectiveRate)}</p>
                    </div>
                  </div>

                  {/* Total acquisition cost */}
                  <div className="bg-white/5 border border-white/8 mb-6" style={{ padding: '1.25rem 1.5rem' }}>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-white/80 font-light" style={{ fontSize: '0.875rem' }}>Dutiable value</span>
                      <span className="text-white font-semibold" style={{ fontSize: '0.9rem' }}>{fmt(priceNum)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-white/80 font-light" style={{ fontSize: '0.875rem' }}>Stamp duty</span>
                      <span className="text-white font-semibold" style={{ fontSize: '0.9rem' }}>{fmt(result.duty)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-4">
                      <span className="text-white font-black uppercase tracking-tight" style={{ fontSize: '0.9rem' }}>Value plus duty only</span>
                      <span className="text-teal font-black" style={{ fontSize: '1rem' }}>{fmt(result.totalCost)}</span>
                    </div>
                  </div>

                  {/* Applicable rate calculation */}
                  <div className="border border-white/10 mb-5">
                    <div className="border-b border-white/10 px-4 py-4">
                      <p className="text-white/80 font-semibold uppercase tracking-widest" style={{ fontSize: '0.65rem' }}>Applicable rate calculation</p>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full" style={{ fontSize: '0.8rem' }}>
                        <thead>
                          <tr className="border-b border-white/8">
                            <th className="text-left text-white/80 font-semibold uppercase tracking-wider px-4 py-4" style={{ fontSize: '0.62rem' }}>Range</th>
                            <th className="text-right text-white/80 font-semibold uppercase tracking-wider px-4 py-4" style={{ fontSize: '0.62rem' }}>Taxable</th>
                            <th className="text-right text-white/80 font-semibold uppercase tracking-wider px-4 py-4" style={{ fontSize: '0.62rem' }}>Tax</th>
                          </tr>
                        </thead>
                        <tbody>
                          {result.breakdown.map((row, i) => (
                            <tr key={i} className={`border-b border-white/6 ${row.tax > 0 ? '' : 'opacity-50'}`}>
                              <td className="text-white/80 font-light px-4 py-4">{row.range}</td>
                              <td className="text-right text-white/80 font-light px-4 py-4">{fmt(row.taxable)}</td>
                              <td className="text-right text-white font-semibold px-4 py-4">{fmt(row.tax)}</td>
                            </tr>
                          ))}
                          <tr className="bg-teal/8">
                            <td className="text-white font-black uppercase tracking-tight px-4 py-4" colSpan={2}>Total stamp duty</td>
                            <td className="text-right text-teal font-black px-4 py-4">{fmt(result.duty)}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {result.note && (
                    <div className="border border-yellow-500/20 bg-yellow-500/5 px-6 py-5 mb-4">
                      <p className="text-yellow-300/70 font-light" style={{ fontSize: '0.78rem' }}>{result.note}</p>
                    </div>
                  )}

                  <p className="text-white/80 font-light mb-4 leading-relaxed" style={{ fontSize: '0.75rem', lineHeight: 1.7 }}>
                    Estimate only. Other costs are excluded, including GST adjustments, legal and lender fees, registration, land tax and settlement adjustments. No automatic legal-fee percentage is added. Concessions, mixed-use property, foreign purchaser rules, linked transactions and landholder duty need separate assessment. Confirm the contract date, dutiable value and duty with your solicitor or revenue office.
                  </p>

                  <button onClick={handleReset} className="text-white/80 hover:text-white/80 transition-colors font-light" style={{ fontSize: '0.82rem' }}>
                    ← Reset
                  </button>
                </div>
              )}
            </FadeIn>
          </div>

          {/* spacer */}
          <div style={{ paddingBottom: 'clamp(4rem,8vw,6rem)' }} />

          <section className="max-w-3xl text-white/80 leading-relaxed mb-12" aria-labelledby="duty-assumptions">
            <h2 id="duty-assumptions" className="text-white text-2xl font-bold mb-4">What this estimate covers</h2>
            <p className="mb-4">For current transactions from 1 July 2026 to 30 June 2027, using ordinary commercial property general rates. NSW uses the published base amounts. QLD, WA and Tasmania round the excess up to each $100 where required. ACT commercial duty is nil up to $2.1 million, then 5% of the entire value. NT uses its formula below $525,000 and whole-value rates above it.</p>
            <p className="mb-4">Worked NSW example: $1,350,000 dutiable value gives $52,237 + ($60,000 x 5.5%) = $55,537. Value plus duty is $1,405,537, before all other acquisition costs. The residential premium rate is not applied to wholly commercial NSW land.</p>
            <p className="mb-4">For Newcastle and Hunter buyers, read our <Link className="text-teal underline" href="/blog/commercial-property-stamp-duty-australia-guide">commercial property stamp duty guide</Link> and discuss your <Link className="text-teal underline" href="/buyers-agency">commercial buyers agency brief</Link>. A calculator cannot determine your legal or tax position.</p>
            <p className="mb-4">Check <a className="text-teal underline" href="https://www.sro.vic.gov.au/businesses-and-organisations/commercial-and-industrial-property-tax/understanding-commercial-and-industrial-property-tax">Victorian CIPT transaction status</a> and <a className="text-teal underline" href="https://www.revenuesa.sa.gov.au/__data/assets/pdf_file/0006/1452993/IC_103.pdf">South Australian qualifying land rules</a> before choosing an exemption. Concessional WA business-asset rates are not modelled.</p>
            <h3 className="text-white text-xl font-bold mb-3">Official rates and assumptions</h3>
            <ul className="list-disc pl-6">{Object.entries(DUTY_SOURCES).map(([state, source]) => <li key={state}><a className="text-teal underline" href={source}>{state} official duty information</a></li>)}</ul>
          </section>

          {/* CTA */}
          <div className="mt-20 md:mt-28 pt-12 border-t border-white/8 max-w-2xl">
            <p className="text-teal font-semibold uppercase tracking-[0.3em] mb-3" style={{ fontSize: '0.7rem' }}>Ready to buy?</p>
            <h2 className="text-white font-black uppercase leading-tight tracking-tight mb-4"
              style={{ fontSize: 'clamp(1.5rem,3vw,2.5rem)' }}>
              Plan your property search and acquisition budget with our team. Your solicitor and accountant advise on legal and tax structure.
            </h2>
            <a href={ENQUIRY.contactUrl} target="_blank" rel="noopener noreferrer"
              className="bg-teal text-white font-bold no-underline hover:bg-dark-teal transition-colors inline-flex items-center justify-center uppercase tracking-[0.14em] min-h-[52px] w-full sm:w-auto"
              style={{ padding: '1.25rem 3.5rem', fontSize: '0.72rem', borderRadius: '0.5rem' }}>
              Book a Buyer Consultation →
            </a>
          </div>

        </div>
      </div>

      {/* CTA section */}
      <section className="bg-teal" style={SEC}>
        <div className="max-w-screen-xl mx-auto text-center" style={WRAP}>
          <h2 className="text-near-black font-black uppercase leading-tight tracking-tight mb-6"
            style={{ fontSize: 'clamp(1.75rem,3.5vw,3.5rem)' }}>
            Know your acquisition costs before you make an offer.
          </h2>
          <p className="text-near-black font-light leading-relaxed mb-12 mx-auto"
            style={{ fontSize: '1rem', maxWidth: '36rem', lineHeight: 1.75 }}>
            Compare property options and planned acquisition costs with our team. Confirm tax, legal and finance decisions with your appointed advisers.
          </p>
          <a href="/contact?service=buying#contact-enquiry"
            className="inline-block bg-white text-dark-teal font-bold no-underline hover:bg-light-teal transition-colors"
            style={{ padding: '1.25rem 3rem', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', borderRadius: '0.5rem' }}>Enquire</a>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-gray-50" style={{ padding: "1.5rem clamp(1.5rem,8vw,10rem)" }}>
        <div className="max-w-screen-xl mx-auto">
          <p className="text-mid-grey font-light text-center" style={{ fontSize: "0.72rem", lineHeight: 1.7 }}>
            This calculator provides estimates only. Rates and thresholds change, verify with your accountant or solicitor before relying on these figures. This is not financial or legal advice.
          </p>
        </div>
      </div>
      </main>

      <Footer />
    </>
  )
}
