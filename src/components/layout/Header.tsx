'use client'

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { languageNames, locales, type Locale } from '@/i18n/locales'

export type MenuItem = { href: string, label: string }

type Labels = { nav: string, open: string, close: string, language: string }

export function Header({ locale, navigation, labels, logo, socials, action, preview }: {
  locale: Locale, navigation: MenuItem[], labels: Labels, logo: ReactNode, socials: ReactNode, action: ReactNode, preview?: boolean,
}) {
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const language = useRef<HTMLDetailsElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const element = header.current
    if (!element) return
    const hero = document.getElementById('home')
    const sections = navigation.flatMap(link => {
      const section = link.href.startsWith('#') ? document.getElementById(link.href.slice(1)) : null
      return section ? [{ id: link.href, element: section }] : []
    }).sort((a, b) => a.element.offsetTop - b.element.offsetTop)
    const wide = window.matchMedia('(min-width: 801px)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let sticky = false
    let animation: Animation | undefined

    function update() {
      frame = 0
      if (!element) return
      const next = hero ? hero.getBoundingClientRect().bottom <= 0 : true
      if (next !== sticky) {
        const style = getComputedStyle(element)
        const from = element.classList.contains('is-sticky')
          ? { transform: style.transform, opacity: style.opacity }
          : { transform: 'translateY(-100%)', opacity: 0 }
        sticky = next
        animation?.cancel()
        if (motion.matches) {
          element.classList.toggle('is-sticky', sticky)
        } else {
          element.classList.add('is-sticky')
          animation = element.animate([from, {
            transform: sticky ? 'translateY(0)' : 'translateY(-100%)', opacity: sticky ? 1 : 0,
          }], { duration: sticky ? 320 : 240, easing: 'cubic-bezier(0.22,1,.36,1)', fill: 'forwards' })
          animation.onfinish = () => {
            element.classList.toggle('is-sticky', sticky)
            animation?.cancel()
          }
        }
      }
      const line = element.offsetHeight + 40
      const current = sections.findLast(section => section.element.getBoundingClientRect().top <= line)
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      setActive((bottom ? sections.at(-1)?.id : current?.id ?? sections[0]?.id) || '')
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const closeMenu = () => setMenuOpen(false)
    function keys(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (language.current?.open) {
        language.current.open = false
        language.current.querySelector('summary')?.focus()
      } else if (toggle.current?.getAttribute('aria-expanded') === 'true') {
        closeMenu()
        toggle.current.focus()
      }
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && language.current && !language.current.contains(event.target)) language.current.open = false
    }
    wide.addEventListener('change', closeMenu)
    document.addEventListener('keydown', keys)
    document.addEventListener('pointerdown', outside)
    for (const event of ['scroll', 'resize', 'pageshow', 'hashchange']) window.addEventListener(event, schedule, { passive: true })
    schedule()
    return () => {
      wide.removeEventListener('change', closeMenu)
      document.removeEventListener('keydown', keys)
      document.removeEventListener('pointerdown', outside)
      for (const event of ['scroll', 'resize', 'pageshow', 'hashchange']) window.removeEventListener(event, schedule)
      cancelAnimationFrame(frame)
      animation?.cancel()
    }
  }, [navigation])

  function switchLanguage(event: MouseEvent<HTMLAnchorElement>) {
    const anchor = window.location.hash
    if (anchor && document.getElementById(anchor.slice(1))) event.currentTarget.hash = anchor
  }

  return <header className="header" ref={header}>
    {logo}
    <button className="menu-toggle" type="button" ref={toggle} aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen ? labels.close : labels.open} onClick={() => setMenuOpen(open => !open)}>
      <span /><span /><span />
    </button>
    <nav id="navigation" className={menuOpen ? 'is-open' : undefined} aria-label={labels.nav}>
      {navigation.map((item, index) => <a key={index} href={item.href} aria-current={active === item.href ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
    </nav>
    <div className="header-actions">
      {socials}
      <details className="language-menu" ref={language}>
        <summary className="language" aria-label={`${locale.toUpperCase()} · ${labels.language} (${languageNames[locale]})`}>{locale.toUpperCase()}</summary>
        <ul>{locales.map(code => <li key={code}><a href={`/${code}${preview ? '/preview' : ''}`} hrefLang={code} lang={code} onClick={switchLanguage} aria-current={code === locale ? 'page' : undefined}>{languageNames[code]}</a></li>)}</ul>
      </details>
      {action}
    </div>
  </header>
}
