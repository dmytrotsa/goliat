'use client'

import { useState, type ReactNode } from 'react'

export function Marquee({ title, label, region, pauseLabel, playLabel, items }: {
  title?: string | null, label: string, region: string, pauseLabel: string, playLabel: string, items: ReactNode[],
}) {
  const [paused, setPaused] = useState(false)
  const repeated = items.length > 1
  if (!items.length) return null
  return <section className="client-logos" id="partners" aria-label={label}>
    <div className="client-logos-label">
      <span>{title}</span>
      {repeated && <button className="animation-toggle" type="button" aria-label={paused ? playLabel : pauseLabel} onClick={() => setPaused(value => !value)}>{paused ? '▶' : 'Ⅱ'}</button>}
    </div>
    <div className="client-logos-marquee" role="region" aria-label={region} tabIndex={0} data-paused={paused}>
      <div className={`client-logos-track${repeated ? ' is-repeating' : ''}`}>
        {items.map((item, index) => <div key={index} className="client-logo-item">{item}</div>)}
        {repeated && items.map((item, index) => <div key={index} className="client-logo-item duplicate-logo" aria-hidden="true">{item}</div>)}
      </div>
    </div>
  </section>
}
