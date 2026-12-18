'use client'
import { ORGANIZATION_SCHEMA } from '@/lib/site-schema'

import { useState } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FadeIn from '@/components/FadeIn'
import { ENQUIRY } from '@/lib/constants'
import ToolGate from '@/components/ToolGate'
import ServiceFaq from '@/components/ServiceFaq'

const SEC = { paddingTop: 'clamp(5rem,10vw,12rem)', paddingBottom: 'clamp(5rem,10vw,12rem)' }
const WRAP = { paddingLeft: 'clamp(1.5rem,8vw,10rem)', paddingRight: 'clamp(1.5rem,8vw,10rem)' }

function fmt(n: number) {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 }).format(n)
}
function fmtPct(n: number) { return n.toFixed(2) + '%' }
function parseNum(s: string) {
  const value = s.replace(/[$,\s]/g, '')
  return value === '' ? 0 : /^\d+(?:\.\d+)?$/.test(value) ? Number(value) : Number.NaN
}

import { calculate, type Result } from '@/lib/rental-yield'

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": 'WebPage',
  "name": "Commercial Rental Yield Calculator | Your Office Space",
  "description": "Calculate gross and net rental yield on commercial property investments.",
  "url": "https://www.yourofficespace.au/resources/rental-yield-calculator",

  isAccessibleForFree: true,
  "provider": ORGANIZATION_SCHEMA,
  "spatialCoverage": { "@type": "Country", "name": "Australia" },
}

export default function RentalYieldCalculatorPage() {
  const [price, setPrice] = useState('')
  const [rent, setRent] = useState('')
  const [outgoings, setOutgoings] = useState('')
  const [vacancy, setVacancy] = useState('5')
  const [mgmtFee, setMgmtFee] = useState('8')
  const [calculatedResult, setResult] = useState<Result | null>(null)
  const [resultKey, setResultKey] = useState('')

  const priceNum = parseNum(price)
  const rentNum = parseNum(rent)
  const outgoingsNum = parseNum(outgoings)
  const vacancyNum = parseFloat(vacancy) || 0
  const mgmtFeeNum = parseFloat(mgmtFee) || 0

  const canCalc = [priceNum, rentNum, outgoingsNum, vacancyNum, mgmtFeeNum].every(Number.isFinite) && priceNum > 0 && rentNum > 0 && outgoingsNum >= 0 && vacancyNum >= 0 && vacancyNum < 100 && mgmtFeeNum >= 0 && mgmtFeeNum < 100

  const inputKey = JSON.stringify([priceNum, rentNum, outgoingsNum, vacancyNum, mgmtFeeNum])
  const result = resultKey === inputKey ? calculatedResult : null

  function handleCalc() {
    if (!canCalc) return
    const r = calculate(priceNum, rentNum, outgoingsNum, vacancyNum, mgmtFeeNum)
    setResult(r)
    setResultKey(inputKey)
  }

  function handleReset() {
    setResult(null)
    setPrice('')
    setRent('')
    setOutgoings('')
    setVacancy('5')
    setMgmtFee('8')
  }

  const grossYieldDisplay = result ? fmtPct(result.grossYield) : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Nav />

      <main id="main-content" tabIndex={-1}>

      <div className="min-h-screen bg-near-black" style={{ paddingTop: 'clamp(6rem,14vw,10rem)' }}>
        <div className="max-w-screen-xl mx-auto" style={{ ...WRAP, paddingTop: 'clamp(4rem,8vw,6rem)', paddingBottom: 'clamp(5rem,10vw,9rem)' }}>

          {/* Header */}
          <FadeIn>
            <div className="max-w-2xl" style={{ marginBottom: "clamp(3rem,6vw,5rem)" }}>
              <div className="inline-flex items-center gap-2 border border-teal/30 mb-5" style={{ padding: '0.4rem 1rem' }}>
                <span className="bg-teal rounded-sm" style={{ width: '0.35rem', height: '0.35rem' }} />
                <span className="text-teal font-semibold uppercase tracking-[0.3em]" style={{ fontSize: '0.65rem' }}>Free Tool</span>
              </div>
              <h1 className="text-white font-black uppercase leading-tight tracking-tight"
                style={{ fontSize: 'clamp(2rem,5vw,4rem)', marginBottom: '1.25rem' }}>
                Rental Yield Calculator
              </h1>
              <p className="text-white/80 font-light leading-relaxed" style={{ fontSize: '1rem', lineHeight: 1.85 }}>
                Estimate commercial rental yield using a purchase price, weekly rent, vacancy allowance, owner-paid annual outgoings and a management fee. Gross yield is shown immediately; contact details are required to unlock the net breakdown. The result is an indicative income ratio, not a valuation, finance assessment or expected investment return.
              </p>
            </div>
          </FadeIn>

          {/* Calculator */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-start" style={{ gap: "clamp(2.5rem,6vw,5rem)" }}>

            {/* Inputs */}
            <FadeIn delay={60}>
              <p className="text-white/75 font-semibold uppercase tracking-[0.25em]" style={{ fontSize: '0.7rem', marginBottom: '2rem' }}>Property details</p>

              <div className="flex flex-col" style={{ gap: "2rem" }}>
                {/* Purchase price */}
                <div>
                  <label className="block text-white/75 font-semibold" style={{ marginBottom: '0.875rem', fontSize: '0.82rem', letterSpacing: '0.04em' }}>
                    Purchase price ($) <span className="text-teal">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/75 font-light" style={{ fontSize: '1rem' }}>$</span>
                    <input aria-label="Purchase price in Australian dollars" inputMode="decimal" type="text" value={price} onChange={e => setPrice(e.target.value)}
                      placeholder="1,200,000"
                      className="w-full bg-white/8 text-white border border-white/15 focus:border-teal outline-none font-light placeholder:text-white/75 transition-colors"
                      style={{ padding: '0.9rem 1rem 0.9rem 2rem', fontSize: '1.1rem' }}
                    />
                  </div>
                </div>

                {/* Weekly rent */}
                <div>
                  <label className="block text-white/75 font-semibold" style={{ marginBottom: '0.875rem', fontSize: '0.82rem', letterSpacing: '0.04em' }}>
                    Weekly rent ($) <span className="text-teal">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/75 font-light" style={{ fontSize: '1rem' }}>$</span>
                    <input aria-label="Weekly rent in Australian dollars" inputMode="decimal" type="text" value={rent} onChange={e => setRent(e.target.value)}
                      placeholder="1,500"
                      className="w-full bg-white/8 text-white border border-white/15 focus:border-teal outline-none font-light placeholder:text-white/75 transition-colors"
                      style={{ padding: '0.9rem 1rem 0.9rem 2rem', fontSize: '1.1rem' }}
                    />
                  </div>
                </div>

                {/* Annual outgoings */}
                <div>
                  <label className="block text-white/75 font-semibold" style={{ marginBottom: '0.875rem', fontSize: '0.82rem', letterSpacing: '0.04em' }}>
                    Annual outgoings ($) <span className="text-white/75 font-light">optional</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/75 font-light" style={{ fontSize: '1rem' }}>$</span>
                    <input aria-label="Annual owner-paid outgoings in Australian dollars" inputMode="decimal" type="text" value={outgoings} onChange={e => setOutgoings(e.target.value)}
                      placeholder="12,000"
                      className="w-full bg-white/8 text-white border border-white/15 focus:border-teal outline-none font-light placeholder:text-white/75 transition-colors"
                      style={{ padding: '0.9rem 1rem 0.9rem 2rem', fontSize: '1.1rem' }}
                    />
                  </div>
                  <p className="text-white/75 font-light mt-1" style={{ fontSize: '0.75rem' }}>Rates, insurance, land tax paid by landlord. Enter only owner-paid costs, excluding the management fee already entered below.</p>
                </div>

                {/* Vacancy rate */}
                <div>
                  <label className="block text-white/75 font-semibold" style={{ marginBottom: '0.875rem', fontSize: '0.82rem', letterSpacing: '0.04em' }}>
                    Vacancy rate (%)
                  </label>
                  <div role="group" aria-label="Vacancy allowance" className="flex gap-3 flex-wrap mb-2">
                    {['0', '2', '5', '8', '10', '15'].map(v => (
                      <button key={v} aria-pressed={vacancy === v} onClick={() => setVacancy(v)}
                        className={`font-bold border transition-colors ${vacancy === v ? 'border-teal bg-teal/10 text-white' : 'border-white/15 text-white/75 hover:border-white/30 hover:text-white'}`}
                        style={{ padding: '0.55rem 0.9rem', fontSize: '0.88rem' }}>
                        {v}%
                      </button>
                    ))}
                  </div>
                  <p className="text-white/75 font-light" style={{ fontSize: '0.75rem' }}>Illustrative default 5% of annual rent. Replace with your own vacancy assumption.</p>
                </div>

                {/* Management fee */}
                <div>
                  <label className="block text-white/75 font-semibold" style={{ marginBottom: '0.875rem', fontSize: '0.82rem', letterSpacing: '0.04em' }}>
                    Annual management fee (%)
                  </label>
                  <div role="group" aria-label="Management fee" className="flex gap-3 flex-wrap mb-2">
                    {['0', '5', '6', '7', '8', '10'].map(v => (
                      <button key={v} aria-pressed={mgmtFee === v} onClick={() => setMgmtFee(v)}
                        className={`font-bold border transition-colors ${mgmtFee === v ? 'border-teal bg-teal/10 text-white' : 'border-white/15 text-white/75 hover:border-white/30 hover:text-white'}`}
                        style={{ padding: '0.55rem 0.9rem', fontSize: '0.88rem' }}>
                        {v}%
                      </button>
                    ))}
                  </div>
                  <p className="text-white/75 font-light" style={{ fontSize: '0.75rem' }}>Illustrative default 8%, applied to effective rent after vacancy. Use the fee basis in your actual proposal.</p>
                </div>

                <button onClick={handleCalc} disabled={!canCalc}
                  className={`font-bold transition-all ${canCalc ? 'bg-action-teal text-white hover:bg-dark-teal cursor-pointer' : 'bg-white/10 text-white/75 cursor-not-allowed'}`}
                  style={{ padding: '1.25rem 3rem', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', alignSelf: 'flex-start', borderRadius: '0.5rem' }}>
                  Calculate →
                </button>
              </div>
            </FadeIn>

            {/* Results */}
            <FadeIn delay={120}>
              {!result ? (
                <div className="border border-white/8 bg-white/3" style={{ padding: '2.5rem 2rem' }}>
                  <p className="text-white/75 font-light text-center" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
                    Enter the purchase price and weekly rent to see your yield calculation.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-white/75 font-semibold uppercase tracking-[0.25em] mb-6" style={{ fontSize: '0.7rem' }}>Your results</p>

                  {/* Gross yield, shown instantly, no gate */}
                  <div className="bg-teal/10 border border-teal/30 mb-6" style={{ padding: '1.75rem 1.5rem' }}>
                    <p className="text-teal/70 font-semibold uppercase tracking-widest mb-1" style={{ fontSize: '0.65rem' }}>Gross yield</p>
                    <p className="text-teal font-black leading-none mb-1" style={{ fontSize: '3rem' }}>{grossYieldDisplay}</p>
                    <p className="text-teal/50 font-light" style={{ fontSize: '0.78rem' }}>
                      Annual gross income: {fmt(result.annualGross)}
                    </p>
                  </div>

                  {/* Net breakdown, behind ToolGate */}
                  <ToolGate
                    tool="Rental Yield Calculator"
                    context={() => `Purchase price: $${priceNum} | Weekly rent: $${rentNum} | Gross yield: ${fmtPct(result!.grossYield)} | Net yield: ${fmtPct(result!.netYield)}`}
                    heading="Unlock the full net breakdown"
                    subheading="See net yield, monthly income, break-even rent and more, free."
                    teaser={
                      <div>
                        <div className="border border-white/10">
                          <div className="border-b border-white/10 px-5 py-3">
                            <p className="text-white/75 font-semibold uppercase tracking-widest" style={{ fontSize: '0.65rem' }}>Net breakdown, unlock to view</p>
                          </div>
                          {['Net yield', 'Annual net income', 'Monthly net income', 'Weekly effective rent', 'Break-even weekly rent'].map((label, i) => (
                            <div key={i} className="flex justify-between items-center px-5 py-4 border-b border-white/6">
                              <span className="text-white/75 font-light" style={{ fontSize: '0.875rem' }}>{label}</span>
                              <span className="w-20 h-3 bg-white/10 rounded-sm" />
                            </div>
                          ))}
                        </div>
                      </div>
                    }
                  >
                    {/* Full net breakdown */}
                    <div className="border border-white/10">
                      <div className="border-b border-white/10 px-5 py-3">
                        <p className="text-white/75 font-semibold uppercase tracking-widest" style={{ fontSize: '0.65rem' }}>Net breakdown</p>
                      </div>
                      {[
                        { label: 'Gross yield', value: fmtPct(result.grossYield), highlight: false },
                        { label: 'Net yield', value: fmtPct(result.netYield), highlight: true },
                        { label: 'Annual gross income', value: fmt(result.annualGross), highlight: false },
                        { label: 'Vacancy deduction', value: `−${fmt(result.annualGross - result.weeklyEffective * 52)}`, highlight: false },
                        { label: 'Management fee deduction', value: `−${fmt(result.annualMgmtFee)}`, highlight: false },
                        { label: 'Annual outgoings', value: `−${fmt(outgoingsNum)}`, highlight: false },
                        { label: 'Annual net income', value: fmt(result.annualNet), highlight: true },
                        { label: 'Monthly net income', value: fmt(result.monthlyNet), highlight: false },
                        { label: 'Weekly effective rent (after vacancy)', value: fmt(result.weeklyEffective), highlight: false },
                        ...(outgoingsNum > 0 ? [{ label: 'Break-even weekly rent', value: fmt(result.weeklyBreakEven), highlight: false }] : []),
                      ].map((row, i, arr) => (
                        <div key={i} className={`flex justify-between items-center px-5 py-4 ${i < arr.length - 1 ? 'border-b border-white/6' : ''} ${row.highlight ? 'bg-teal/10' : ''}`}>
                          <span className={`font-light ${row.highlight ? 'text-teal font-semibold' : 'text-white/75'}`} style={{ fontSize: '0.875rem' }}>{row.label}</span>
                          <span className={`font-bold ${row.highlight ? 'text-teal' : 'text-white'}`} style={{ fontSize: '0.9rem' }}>{row.value}</span>
                        </div>
                      ))}
                    </div>

                    <p className="text-white/75 font-light mt-5 leading-relaxed" style={{ fontSize: '0.75rem', lineHeight: 1.7 }}>
                      This is an estimate only. Verify with a qualified accountant or solicitor before making decisions.
                    </p>

                    <button onClick={handleReset} className="block mt-4 text-white/75 hover:text-white/75 transition-colors font-light" style={{ fontSize: '0.82rem' }}>
                      ← Reset
                    </button>
                  </ToolGate>
                </div>
              )}
            </FadeIn>
          </div>

          {/* spacer */}
          <div style={{ paddingBottom: 'clamp(4rem,8vw,6rem)' }} />

          {/* CTA */}
          <div className="mt-20 md:mt-28 pt-12 border-t border-white/8 max-w-2xl">
            <p className="text-teal font-semibold uppercase tracking-[0.3em] mb-3" style={{ fontSize: '0.7rem' }}>Want expert analysis?</p>
            <h2 className="text-white font-black uppercase leading-tight tracking-tight mb-4"
              style={{ fontSize: 'clamp(1.5rem,3vw,2.5rem)' }}>
              Discuss the premises, lease income assumptions and questions to put to your advisers.
            </h2>
            <a href={ENQUIRY.contactUrl} target="_blank" rel="noopener noreferrer"
              className="inline-block bg-action-teal text-white font-bold no-underline hover:bg-dark-teal transition-colors"
              style={{ padding: '1rem 2.25rem', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Book a Buyer Consultation →
            </a>
          </div>

        </div>
      </div>

      {/* CTA section */}
      <section className="bg-action-teal" style={SEC}>
        <div className="max-w-screen-xl mx-auto text-center" style={WRAP}>
          <h2 className="text-white font-black uppercase leading-tight tracking-tight mb-6"
            style={{ fontSize: 'clamp(1.75rem,3.5vw,3.5rem)' }}>
            Numbers look good? Let&apos;s talk strategy.
          </h2>
          <p className="text-white font-light leading-relaxed mb-12 mx-auto"
            style={{ fontSize: '1rem', maxWidth: '36rem', lineHeight: 1.75 }}>
            Yield is one metric. Compare the premises with your business needs and have financial, tax and valuation assumptions reviewed by the appropriate advisers.
          </p>
          <a href="/contact?service=buying#contact-enquiry"
            className="inline-block bg-white text-action-teal font-bold no-underline hover:bg-light-teal transition-colors"
            style={{ padding: '1.25rem 3rem', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', borderRadius: '0.5rem' }}>Enquire</a>
        </div>
      </section>

      <section className="bg-white py-16" aria-labelledby="rental-yield-method"><div className="max-w-4xl mx-auto px-6 text-charcoal leading-relaxed"><h2 id="rental-yield-method" className="text-near-black text-3xl font-bold mb-6">How commercial rental yield is calculated</h2><p>Gross yield is weekly rent multiplied by 52, divided by the purchase price, then multiplied by 100. The model net yield deducts the vacancy allowance, a management fee on rent after vacancy and the owner-paid annual outgoings you enter, then divides by the purchase price. Use a consistent GST basis for all dollar inputs and obtain advice on the correct treatment for your circumstances.</p><h3 className="text-near-black text-xl font-bold mt-8 mb-4">A hypothetical example</h3><p>A $1,000,000 purchase price and $1,500 weekly rent produce $78,000 annual gross rent and 7.80% gross yield. With 5% vacancy, an 8% management fee on effective rent and $10,000 owner-paid outgoings, model annual net income is $58,172 and net yield is 5.82%. These are invented inputs to explain the arithmetic, not Newcastle market benchmarks.</p><h3 className="text-near-black text-xl font-bold mt-8 mb-4">What the result excludes</h3><p>Loan interest and repayments, tax, acquisition costs, capital works, leasing incentives, extraordinary repairs and capital growth are not calculated. Include only costs the owner bears in the outgoings input and avoid counting the management fee twice. This is not a full cash-flow forecast or an assessment that a property is suitable to buy.</p><p className="mt-6">The separate <Link href="/resources/cap-rate-calculator" className="text-action-teal underline font-semibold">commercial cap-rate calculator</Link> can model price, net operating income or a capitalisation rate from your own assumptions. Read <Link href="/blog/rental-income-commercial-property-value-newcastle" className="text-action-teal underline font-semibold">how rental income relates to commercial property value</Link> for the wider questions, and <a href="https://moneysmart.gov.au/property-investment" className="text-action-teal underline font-semibold">ASIC Moneysmart property-investment guidance</a> for general education.</p></div></section>
      <ServiceFaq heading="Commercial rental yield questions" items={[
        { question: 'What is the difference between gross and net rental yield?', answer: 'Gross yield compares annual rent before costs with purchase price. This model net yield also deducts the vacancy allowance, the management fee on effective rent and owner-paid annual outgoings entered by the user.' },
        { question: 'Does this calculator include finance or tax?', answer: 'No. It excludes loan interest and repayments, tax, acquisition costs, capital works and changes in property value. It is not a complete investment return or cash-flow forecast.' },
        { question: 'Is the net breakdown available without providing contact details?', answer: 'Gross yield is shown immediately. The existing form requests contact details to unlock the full net breakdown. This is an indicative planning tool, not a valuation or advice to buy a property.' },
      ]} />
      {/* Disclaimer */}
      <div className="bg-gray-50" style={{ padding: "1.5rem clamp(1.5rem,8vw,10rem)" }}>
        <div className="max-w-screen-xl mx-auto">
          <p className="text-mid-grey font-light text-center" style={{ fontSize: "0.72rem", lineHeight: 1.7 }}>
            This calculator uses your inputs and the stated arithmetic assumptions. It excludes debt, tax, acquisition costs, capital works and changes in property value. It is general information, not financial, tax, legal or valuation advice.
          </p>
        </div>
      </div>
      </main>

      <Footer />
    </>
  )
}
