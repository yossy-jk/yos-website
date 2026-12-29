import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import FurnitureConversationBooking from '@/components/FurnitureConversationBooking'
import Footer from '@/components/Footer'
import styles from '../page.module.css'

export const metadata: Metadata = {
  title: 'Get Furniture Project Help and Pricing | Your Office Space',
  description: 'Tell us about your furniture project, space planning or product selection. Start with your name and email, or book a project discovery session.',
  alternates: { canonical: 'https://www.yourofficespace.au/furniture/newcastle-maitland/enquiry' },
  robots: { index: false, follow: true },
}

export default function FurnitureProjectEnquiryPage() {
  return <><header className={styles.header}><Link href="/" aria-label="Your Office Space home"><Image src="/brand/yos-logo-black.png" alt="Your Office Space" width={3148} height={482} sizes="200px" className={styles.brand} /></Link><a href="tel:0240920733">Call (02) 4092 0733</a></header>
    <main id="main-content" tabIndex={-1} className={styles.main}><div className={`${styles.wrap} ${styles.enquiryLayout}`}>
      <div><Link href="/furniture/newcastle-maitland">Back to furniture project services</Link><p className={styles.eyebrow}>Furniture projects, with someone to guide you</p><h1 className={styles.enquiryHeading}>Let’s make your workplace work.</h1><p>Need help with a layout, choosing products or coordinating your furniture project? Share a rough brief. You do not need a final furniture list or floor plan to start.</p><Image src="/images/furniture/space-liverpool-a.jpg" alt="Modern office with meeting tables, upholstered chairs and lounge seating" width={1024} height={683} sizes="(max-width: 800px) 100vw, 45vw" className={styles.enquiryImage} /><p className={styles.note}>Furniture range inspiration. Products and scope confirmed for your project.</p><h2>What happens next?</h2><p>Our team contacts you to clarify the space, products, quantities and timing. We confirm the proposed furniture, project pricing and delivery or installation scope before you decide.</p><p>Personal furniture guidance and coordination are included at no extra service charge when you buy through us. Furniture, delivery, installation and separately agreed design or fitout project management are quoted.</p><p>No commitment to order. Prefer a conversation now? Call <a href="tel:0240920733">(02) 4092 0733</a>.</p></div>
        <section id="furniture-conversation" className={styles.form} aria-labelledby="conversation-form-heading"><p className={styles.eyebrow}>Start your project conversation</p><h2 id="conversation-form-heading">Get help and access project pricing.</h2><p>Tell us what would help most. We’ll contact you to discuss your brief and prepare the next step towards project pricing. Include your phone number if you’d prefer a call.</p><ContactForm initialService="Furniture" fixedService serviceLabel="a furniture conversation with the YOS team" formName="furniture_conversation" furnitureProjectQualification entryPage="/furniture/newcastle-maitland/enquiry" submitLabel="Get project help and pricing" messagePlaceholder="For example: We’re in Maitland, adding six workstations and would like help with the layout. A rough idea is enough to start." /><div id="project-discovery" className={styles.projectDiscovery}><FurnitureConversationBooking entryPage="/furniture/newcastle-maitland/enquiry" /></div></section>
    </div></main><Footer /></>
}
