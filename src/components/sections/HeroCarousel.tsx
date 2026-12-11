'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

const duration = 6500

export function HeroCarousel({ slides, label, slideLabel, slideNumbers, description, pauseLabel, playLabel }: {
  slides: ReactNode[], label: string, slideLabel: string, slideNumbers: string[], description: string,
  pauseLabel: string, playLabel: string,
}) {
  const hero = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = slides.length

  useEffect(() => {
    const element = hero.current
    if (!element || count < 2 || paused) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let frame = 0
    let last = 0
    let elapsed = 0
    let focused = false

    function tick(time: number) {
      if (last) elapsed += time - last
      last = time
      if (elapsed >= duration) {
        elapsed = 0
        setActive(current => (current + 1) % count)
      }
      element?.style.setProperty('--slide-progress', String(elapsed / duration))
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      const running = visible && !document.hidden && !reduced.matches && !focused
      if (running && !frame) frame = requestAnimationFrame(tick)
      if (!running && frame) {
        cancelAnimationFrame(frame)
        frame = 0
        last = 0
      }
    }
    const focus = () => { focused = true; sync() }
    const blur = (event: FocusEvent) => { focused = element.contains(event.relatedTarget as Node | null); sync() }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(element)
    element.addEventListener('focusin', focus)
    element.addEventListener('focusout', blur)
    document.addEventListener('visibilitychange', sync)
    reduced.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.removeEventListener('focusin', focus)
      element.removeEventListener('focusout', blur)
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
    }
  }, [count, paused])

  if (!count) return null
  return <section className="hero" id="home" ref={hero} aria-label={label} aria-roledescription={count > 1 ? description : undefined}>
    {slides.map((slide, index) => <div key={index} className={`hero-slide${active === index ? ' is-active' : ''}`} role="group" aria-roledescription={slideLabel} aria-label={slideNumbers[index]} aria-hidden={active !== index || undefined} inert={active !== index}>{slide}</div>)}
    {count > 1 && <div className="slide-indicator">
      <span className="slide-current" aria-hidden="true">{String(active + 1).padStart(2, '0')}</span>
      <span className="slide-track" aria-hidden="true"><span /></span>
      <span className="slide-total" aria-hidden="true">{String(count).padStart(2, '0')}</span>
      <button className="animation-toggle" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? playLabel : pauseLabel}>{paused ? '▶' : 'Ⅱ'}</button>
    </div>}
  </section>
}
