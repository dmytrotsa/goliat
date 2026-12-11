import { RichText } from '@payloadcms/richtext-lexical/react'
import type { ReactNode } from 'react'
import { Action, type ButtonContent } from '@/components/ui/Action'
import { lines, Paragraph, Picture } from '@/components/ui/content'
import type { Site } from '@/lib/site-data'
import { safeHref } from '@/lib/site-shared'

type HeadingData = { eyebrow?: string | null, title?: string | null, description?: string | null }

export function Title({ heading, id }: { heading?: HeadingData | null, id: string }) {
  return <div><Paragraph className="eyebrow" value={heading?.eyebrow} />
    {heading?.title && <h2 id={id}>{lines(heading.title)}</h2>}
  </div>
}

function Cards({ heading, id, labelId, className, children }: {
  heading: HeadingData, id: string, labelId: string, className: string, children?: ReactNode,
}) {
  return <section className={`section ${className}`} id={id} aria-labelledby={heading.title ? labelId : undefined}>
    <div className="section-heading"><Title heading={heading} id={labelId} /><Paragraph className="section-description" value={heading.description} /></div>
    {children}
  </section>
}

export function sectionsShown(site: Site) {
  const { homepage: page } = site
  return new Set([
    page.hero?.enabled && site.hero.length ? 'home' : '',
    page.partners?.enabled && site.partners.length ? 'partners' : '',
    page.services?.enabled ? 'services' : '',
    page.advantages?.enabled ? 'advantages' : '',
    page.about?.enabled || (page.team?.enabled && site.team.length) ? 'about' : '',
    page.fleet?.enabled ? 'fleet' : '',
    page.careers?.enabled ? 'careers' : '',
    page.reviews?.enabled && site.reviews.length ? 'reviews' : '',
    page.contact?.enabled ? 'contact' : '',
  ].filter(Boolean))
}

export type Menu = NonNullable<Site['header']['menu']>
export function links(menu: Menu | null | undefined, visible: Set<string>) {
  return (menu || []).flatMap(item => {
    const href = safeHref(item.href) ? item.href : item.section && `#${item.section}`
    return href && (!href.startsWith('#') || visible.has(href.slice(1))) ? [{ href, label: item.label }] : []
  })
}

export function visibleAction(action: ButtonContent | null | undefined, sections: Set<string>, popup: boolean) {
  if (action?.href?.startsWith('#') && !sections.has(action.href.slice(1))) {
    return popup && action.mode === 'popup' ? { ...action, href: undefined } : undefined
  }
  return action
}

export function ContentSections({ site, visible, popup }: { site: Site, visible: Set<string>, popup: boolean }) {
  const { homepage: page } = site
  return <>
    {page.services?.enabled && <Cards heading={page.services} id="services" labelId="services-title" className="services">
      <div className="card-grid">
        {site.services.map((item, index) => {
          const [first, ...rest] = item.description?.split(' ') ?? []
          return <article className="service-card" key={item.id}>
            <Picture image={item.image} alt="" width={72} height={56} />
            <h3>{item.title}</h3>
            {index === 0 && first
              ? <p className="road-description"><span>{lines(first)}</span>{' '}{lines(rest.join(' '))}</p>
              : <Paragraph value={item.description} />}
          </article>
        })}
      </div>
    </Cards>}
    {page.advantages?.enabled && <Cards heading={page.advantages} id="advantages" labelId="about-title" className="about">
      <div className="card-grid">
        {site.advantages.map(item => <article className="photo-card" key={item.id}>
          <Picture image={item.image} width={300} height={326} sizes="(max-width: 520px) 100vw, (max-width: 1100px) 50vw, 25vw" />
          <h3>{item.title}</h3><Paragraph value={item.description} />
        </article>)}
      </div>
    </Cards>}
    {visible.has('about') && <section className="section company" id="about" aria-labelledby={page.about?.enabled && page.about.title ? 'company-title' : undefined}>
      {page.about?.enabled && <div className="company-intro">
        <Title heading={page.about} id="company-title" />
        <div className="company-copy">
          <Paragraph value={page.about.description} />
          {page.about.body && <RichText data={page.about.body} />}
        </div>
      </div>}
      {page.team?.enabled && site.team.length > 0 && <>
        <div className="team-heading"><Paragraph className="eyebrow" value={page.team.eyebrow} />{page.team.title && <h3>{lines(page.team.title)}</h3>}<Paragraph value={page.team.description} /></div>
        <div className="team-grid">
          {site.team.map(item => <article className="team-card" key={item.id}>
            <Picture className="team-photo" image={item.image} sizes="(max-width: 520px) 100vw, (max-width: 800px) 180px, 33vw" />
            <div className="team-copy"><Paragraph className="eyebrow" value={item.position} /><h3>{item.title}</h3><Paragraph value={item.description} /></div>
          </article>)}
        </div>
      </>}
    </section>}
    {page.cta?.enabled && <section className="section cta-band" aria-labelledby={page.cta.title ? 'cta-title' : undefined}>
      <Picture image={page.cta.image} className="cta-background" alt="" fill sizes="100vw" />
      <div>
        <Paragraph className="eyebrow" value={page.cta.eyebrow} />
        {page.cta.title && <h2 id="cta-title">{lines(page.cta.title)}</h2>}
        <Paragraph value={page.cta.description} />
      </div>
      <Action className="button button-large" action={visibleAction(page.cta.action, visible, popup)} arrow="↗" popup={popup} />
    </section>}
    {page.fleet?.enabled && <Cards heading={page.fleet} id="fleet" labelId="fleet-title" className="fleet-section">
      {site.fleet.map(item => <article className="fleet-layout" key={item.id}>
        <Picture className="fleet-feature" image={item.image} sizes="(max-width: 800px) 100vw, 55vw" />
        <div className="fleet-copy">
          <Paragraph className="eyebrow" value={item.eyebrow} />
          <h3>{lines(item.title)}</h3>
          <Paragraph value={item.description} />
          {Boolean(item.specs?.length) && <dl>{item.specs?.map((row, index) => <div key={row.id ?? index}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>}
          <Action action={visibleAction(item.action, visible, popup)} className="text-link" arrow="↗" popup={popup} />
        </div>
      </article>)}
    </Cards>}
    {page.careers?.enabled && <section className="section career-section" id="careers" aria-labelledby={page.careers.title ? 'career-title' : undefined}>
      <div className="career-layout">
        <div>
          <Title heading={page.careers} id="career-title" />
          <Paragraph className="career-description" value={page.careers.description} />
          <Action action={visibleAction(page.careers.action, visible, popup)} className="button button-large" popup={popup} arrow="↗" />
        </div>
        {site.careers.length > 0 && <div className="career-areas">
          <Paragraph className="eyebrow" value={page.careers.areas} />
          {site.careers.map(item => <details key={item.id}><summary>{item.title}<span aria-hidden="true">+</span></summary><Paragraph value={item.description} /></details>)}
          <Paragraph className="small-note" value={page.careers.note} />
        </div>}
      </div>
    </section>}
    {page.reviews?.enabled && site.reviews.length > 0 && <Cards heading={page.reviews} id="reviews" labelId="reviews-title" className="reviews-section">
      <div className="three-grid">
        {site.reviews.map(item => <figure key={item.id} className="review-card">
          <blockquote>{lines(item.quote)}</blockquote>
          <figcaption>{item.image && <Picture className="review-avatar" image={item.image} alt="" width={40} height={40} />}
            <div><strong>{item.title}</strong>{item.company && <span>{item.company}</span>}</div>
          </figcaption>
        </figure>)}
      </div>
    </Cards>}
  </>
}
