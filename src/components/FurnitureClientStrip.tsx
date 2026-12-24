'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from './FurnitureClientStrip.module.css'

type Client = { name: string; image: string; dark?: boolean }

export default function FurnitureClientStrip({ items }: { items: Client[] }) {
  const [paused, setPaused] = useState(false)
  return <div className={styles.strip}>
    <div className={styles.controls}><p>Our relationships span businesses of different sizes and sectors.</p><button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? 'Resume logo scrolling' : 'Pause logo scrolling'}</button></div>
    <div className={styles.viewport} tabIndex={0} aria-label="Businesses who work with Your Office Space, scroll to explore">
      <div className={`${styles.track} ${paused ? styles.paused : ''}`}>
        {[false, true].map(duplicate => <ul key={String(duplicate)} className={`${styles.group} ${duplicate ? styles.duplicate : ''}`} aria-hidden={duplicate || undefined}>{items.map(item => <li key={item.name} className={`${styles.logo} ${item.dark ? styles.dark : ''}`}><Image src={item.image} alt={duplicate ? '' : `${item.name} logo`} width={220} height={90} loading="eager" sizes="180px" /></li>)}</ul>)}
      </div>
    </div>
  </div>
}
