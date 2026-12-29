'use client'
import { useState } from 'react'
import Image from 'next/image'
import ContactForm from './ContactForm'
import { FURNITURE_PROJECT_STAGES } from '@/lib/furniture-project-stages'
import styles from '@/app/furniture/newcastle-maitland/page.module.css'

export default function FurnitureProjectQualification({ initialStage = '' }: { initialStage?: string }) {
  const [stage, setStage] = useState(initialStage)
  const selection = FURNITURE_PROJECT_STAGES.find(item => item.id === stage)
  return <><fieldset className={styles.stageFieldset}><legend>What are you planning for 2027?</legend><p>Choose an option to help us understand your project. You can still enquire if you are unsure.</p><div className={styles.stageOptions}>{FURNITURE_PROJECT_STAGES.map(item => <label key={item.id} className={`${styles.stageOption} ${stage === item.id ? styles.stageSelected : ''}`}><Image src={item.image} alt="" width={300} height={160} sizes="(max-width: 600px) 45vw, 240px" /><span><input type="radio" name="projectStage" value={item.id} checked={stage === item.id} onChange={() => setStage(item.id)} /> {item.label}</span></label>)}</div></fieldset>{stage === 'exploring' && <div className={styles.exploring}><p>Just looking is welcome. Browse and order online without sharing contact details, or use the form below when you want help.</p><a href="https://www.yourofficefurniture.com.au/">Browse furniture online →</a></div>}<ContactForm initialService="Furniture" fixedService serviceLabel="a furniture conversation with the YOS team" formName="furniture_conversation" furnitureProjectQualification projectStage={selection?.label} entryPage="/furniture/newcastle-maitland/enquiry" submitLabel="Discuss my project and pricing" messagePlaceholder="For example: We’re in Maitland, adding six workstations for 2027 and would like help with the layout. A rough idea is enough to start." /></>
}
