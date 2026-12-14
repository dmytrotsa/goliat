import { Action } from '@/components/ui/Action'
import { Paragraph, Picture } from '@/components/ui/content'
import { links, visibleAction } from '@/components/sections/ContentSections'
import type { Site } from '@/lib/site-data'
import type { Locale } from '@/i18n/locales'

export function Footer({ site, visible, popup, labels, locale, policy }: {
  site: Site, visible: Set<string>, popup: boolean, locale: Locale, policy: boolean,
  labels: { footer: string, menu: string, email: string, phone: string, privacy: string },
}) {
  const { footer, company, header } = site
  const menu = links(footer.menu, visible)
  const contacts = [
    { label: labels.email, value: company.email, href: company.email ? `mailto:${company.email}` : undefined },
    { label: labels.phone, value: company.phone, href: company.phone ? `tel:${company.phone.replace(/[^\d+]/g, '')}` : undefined },
    { label: 'NIP', value: company.nip },
    { label: 'REGON', value: company.regon },
  ].filter(item => item.value)
  return <footer className="footer" aria-label={labels.footer}>
    <div className="footer-main">
      <div className="footer-brand">
        <a href={visible.has('home') ? '#home' : '#main'} className="footer-logo">
          <Picture image={header.logo} width={180} height={73} />
        </a>
        <Paragraph value={footer.description} />
      </div>
      {menu.length > 0 && <nav className="footer-nav" aria-label={labels.menu}>
        <Paragraph className="footer-heading" value={footer.menuTitle} />
        {menu.map((item, index) => <a key={index} href={item.href}>{item.label}</a>)}
      </nav>}
      {contacts.length > 0 && <div className="footer-contact">
        <Paragraph className="footer-heading" value={footer.contactTitle} />
        {contacts.map(item => <div className="footer-contact-item" key={item.label}>
          <span>{item.label}</span><strong>{item.href ? <a href={item.href}>{item.value}</a> : item.value}</strong>
        </div>)}
      </div>}
      <div className="footer-cta">
        <Paragraph className="footer-heading" value={footer.ctaTitle} />
        <Paragraph value={footer.ctaDescription} />
        <Action className="button button-large" action={visibleAction(footer.action, visible, popup)} popup={popup} arrow="↗" />
      </div>
    </div>
    <div className="footer-bottom">
      <div className="footer-copyright">
        <Paragraph value={footer.copyright} />
        {policy && <a className="privacy-link" href={`/${locale}/privacy`}>{labels.privacy}</a>}
      </div>
      <Action action={footer.credit} className="footer-created" arrow="↗" external />
      {footer.backToTop && <a className="footer-back-top" href={visible.has('home') ? '#home' : '#main'}>{footer.backToTop}</a>}
    </div>
  </footer>
}
