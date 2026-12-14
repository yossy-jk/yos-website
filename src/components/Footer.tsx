import FooterBreadcrumbs from '@/components/FooterBreadcrumbs'
import { COMPANY_FACTS } from '@/lib/company-facts'
import { COMPANY_POSITIONING, COMPANY_TAGLINE } from '@/lib/company-record'
import PublicEmailLink from '@/components/PublicEmailLink'
import PrivacySettingsButton from '@/components/PrivacySettingsButton'
import Link from 'next/link'
import Image from 'next/image'
import { FLOURISH_LINKS } from '@/lib/flourish-links'
import { CONTACT, SERVICE_LINKS } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="bg-near-black" style={{ paddingTop: 'clamp(4rem,8vw,7rem)', paddingBottom: 'clamp(3rem,6vw,5rem)' }}>
      <div
        className="max-w-[1440px] mx-auto"
        style={{ paddingLeft: 'clamp(1.25rem,3vw,2rem)', paddingRight: 'clamp(1.25rem,3vw,2rem)' }}
      >
        <FooterBreadcrumbs />
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_0.85fr_1fr] gap-10 sm:gap-x-12 lg:gap-x-16 mb-14 md:mb-16">

          {/* Brand */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1 max-w-sm">
            <Link href="/" aria-label="Your Office Space home" className="inline-flex mb-4">
              <Image src="/brand/yos-logo-white.png" alt="Your Office Space" width={3148} height={482} className="h-8 w-auto" />
            </Link>
            <p className="text-white/55 font-light leading-relaxed" style={{ fontSize: '0.875rem' }}>
              {COMPANY_POSITIONING}{' '}
            <span className="block mt-3 text-teal font-semibold" style={{ fontSize: '0.8rem' }}>{COMPANY_TAGLINE}</span>
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="text-white/60 font-bold uppercase tracking-[0.25em] mb-5" style={{ fontSize: '0.65rem' }}>Services</p>
            <nav className="flex flex-col gap-3">
              {SERVICE_LINKS.map(link => (
                <Link key={link.href} href={link.href}
                  className="text-white/55 font-light no-underline hover:text-white transition-colors"
                  style={{ fontSize: '0.875rem' }}>
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link href="/commercial-construction" className="inline-flex min-h-11 items-center text-white/70 text-sm no-underline">Construction project management</Link>
            <Link href="/flourish" className="inline-flex min-h-11 items-center mt-5 text-teal font-semibold text-sm no-underline">Flourish workplace care</Link>
            <nav aria-label="Flourish services" className="flex flex-col gap-3 mt-3">
              {FLOURISH_LINKS.map(link => <Link key={link.href} href={link.href} className="text-white/70 text-sm no-underline hover:text-white">{link.label}</Link>)}
            </nav>
          </div>

          {/* Resources */}
          <div>
            <p className="text-white/60 font-bold uppercase tracking-[0.25em] mb-5" style={{ fontSize: '0.65rem' }}>Resources</p>
            <div className="flex flex-col gap-3">
              {[
                { label: 'About', href: '/about' },
                { label: 'Business facts', href: '/about/facts' },
                { label: 'Work or Partner with YOS', href: '/about/work-with-yos' },
                { label: 'Resources', href: '/resources' },
                { label: 'Free space plan', href: '/free-space-plan' },
                { label: 'Blog', href: '/blog' },
                { label: 'Video Guides', href: '/videos' },
                { label: 'Contact', href: '/contact' },
              ].map(link => (
                <Link key={link.href} href={link.href}
                  className="text-white/55 font-light no-underline hover:text-white transition-colors"
                  style={{ fontSize: '0.875rem' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white/60 font-bold uppercase tracking-[0.25em] mb-5" style={{ fontSize: '0.65rem' }}>Get in touch</p>
            <div className="flex flex-col gap-3">
              <PublicEmailLink email={CONTACT.email} className="text-white/80 font-light no-underline hover:text-white transition-colors py-1"
                style={{ fontSize: '0.875rem' }} />
              <a href={`tel:${CONTACT.phone.replace(/\D/g, '')}`}
                className="text-white/80 font-light no-underline hover:text-white transition-colors py-1"
                style={{ fontSize: '0.875rem' }}>
                {CONTACT.phone}
              </a>
              <a href="https://www.google.com/maps/place/Your+Office+Space/data=!4m2!3m1!1s0x0:0x5d31a90a92535385" target="_blank" rel="noopener noreferrer" className="text-white/80 underline text-sm">View our Google business listing<span className="sr-only"> (opens in a new tab)</span></a>
              <p className="text-white/55 font-light" style={{ fontSize: '0.78rem', lineHeight: 1.8 }}>
                Based in Newcastle<br />{COMPANY_FACTS.address}<br />Visits by appointment.<br />Fitout and furniture projects Australia-wide, subject to project confirmation.<br />Regular cleaning: Newcastle CBD and Lake Macquarie.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '2rem' }}>
          <div className="flex flex-col gap-1">
            <p className="text-white/55 font-light" style={{ fontSize: '0.78rem' }}>
              © {new Date().getFullYear()} {COMPANY_FACTS.legalName}. All rights reserved.<br />ABN {COMPANY_FACTS.abn}. Established {COMPANY_FACTS.founded}.
            </p>
            <p className="text-white/55 font-light" style={{ fontSize: '0.72rem' }}>
              Tenant representation is delivered in NSW by Joseph Kelley, Class 2 licensed real estate agent No. 20565455.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy"
              className="inline-flex min-h-11 items-center px-1 text-white/55 font-light no-underline hover:text-teal transition-colors"
              style={{ fontSize: '0.78rem' }}>
              Privacy Policy
            </Link>
            <PrivacySettingsButton />
            <Link href="/terms"
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-white/55 font-light no-underline hover:text-teal transition-colors"
              style={{ fontSize: '0.78rem' }}>
              Terms
            </Link>
            <a
              href="https://www.linkedin.com/company/yourofficespace"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center px-1 text-white/55 font-light no-underline hover:text-teal transition-colors"
              style={{ fontSize: '0.78rem' }}>
              LinkedIn →
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
