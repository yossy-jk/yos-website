import { COMPANY_FACTS } from './company-facts'
import { COMPANY_POSITIONING } from './company-record'
export const SITE_URL = 'https://www.yourofficespace.au'
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const LOGO_URL = `${SITE_URL}/brand/yos-logo-black.png`

export const SERVICE_TYPES = [
  'Tenant Representation and Commercial Leasing',
  'Commercial Property Buying',
  'Commercial FitOut',
  'Client-side Commercial Construction Project Management',
  'Office and Commercial Furniture',
  'Commercial Cleaning',
  'Office Plant Hire',
  'Office Electrical Test and Tag Coordination',
  'Office Fire Compliance Coordination',
  'Office First Aid Compliance Coordination',
] as const

export const ORGANIZATION_SCHEMA = {
  '@type': ['Organization', 'LocalBusiness'],
  '@id': ORGANIZATION_ID,
  name: 'Your Office Space',
  legalName: COMPANY_FACTS.legalName,
  taxID: COMPANY_FACTS.abn,
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: LOGO_URL },
  image: LOGO_URL,
  telephone: '+61240920733',
  email: 'hello@yourofficespace.au',
  description: COMPANY_POSITIONING,
  address: { '@type': 'PostalAddress', streetAddress: '2 Portside Crescent', addressLocality: 'Maryville', addressRegion: 'NSW', postalCode: '2293', addressCountry: 'AU' },
  foundingDate: '2025',
  knowsAbout: SERVICE_TYPES,
  brand: { '@type': 'Brand', name: 'Your Office Furniture', url: 'https://www.yourofficefurniture.com.au' },
  sameAs: ['https://www.linkedin.com/company/yourofficespace', 'https://www.google.com/maps/place/Your+Office+Space/data=!4m2!3m1!1s0x0:0x5d31a90a92535385'],
} as const
