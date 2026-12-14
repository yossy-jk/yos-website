import { COMPANY_FACTS } from '@/lib/company-facts'
export default function FeeDisclosure() {
  return <aside className="service-fee-disclosure" aria-label="Fees and payment disclosure"><h2>How we are paid</h2><p>{COMPANY_FACTS.feeDisclosure}</p></aside>
}
