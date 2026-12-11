import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/locales'
import { ContactForm, QuickContact } from '@/components/forms/ContactForms'
import { ContentSections, links, sectionsShown, Title, visibleAction } from '@/components/sections/ContentSections'
import { HeroCarousel } from '@/components/sections/HeroCarousel'
import { Marquee } from '@/components/sections/Marquee'
import { Action } from '@/components/ui/Action'
import { lines, Paragraph, Picture } from '@/components/ui/content'
import { hasPolicy, type Site } from '@/lib/site-data'
import { siteOrigin } from '@/lib/environment'
import { Footer } from './Footer'
import { Header } from './Header'
import { Social } from './Social'

export async function SitePage({ site, locale, preview }: { site: Site, locale: Locale, preview?: boolean }) {
  const t = await getTranslations({ locale, namespace: 'Site' })
  const { homepage: page, header, company, contactSettings } = site
  const visible = sectionsShown(site)
  const home = visible.has('home')
  const policy = hasPolicy(contactSettings)
  const mainForm = policy && Boolean(contactSettings.mainEnabled) && !preview
  const popup = policy && Boolean(contactSettings.quickEnabled) && !preview
  const formProps = {
    locale, form: contactSettings.form || {}, consent: contactSettings.consentLabel || '',
    policyVersion: contactSettings.policyVersion || '',
  }
  const animations = { pauseLabel: t('pause'), playLabel: t('play') }
  const logo = <a href={home ? '#home' : '#main'} aria-label={t('home')}>
    <Picture image={header.logo} className="logo" width={180} height={73} preload />
  </a>
  const headerLabels = { nav: t('menu'), open: t('openMenu'), close: t('closeMenu'), language: t('language') }
  const footerLabels = { footer: t('footer'), menu: t('footerNav'), email: t('email'), phone: t('phone'), privacy: t('privacy') }
  const contacts = [
    { label: t('email'), value: company.email, href: company.email ? `mailto:${company.email}` : undefined },
    { label: t('phone'), value: company.phone, href: company.phone ? `tel:${company.phone.replace(/[^\d+]/g, '')}` : undefined },
    { label: t('address'), value: company.address },
  ].filter(item => item.value)
  const organization = company.name ? {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: siteOrigin(),
    logo: typeof header.logo === 'object' && header.logo?.url ? new URL(header.logo.url, siteOrigin()).href : undefined,
    email: company.email || undefined,
    telephone: company.phone || undefined,
    address: company.address || undefined,
    taxID: company.nip || undefined,
    sameAs: [company.facebook, company.instagram, company.linkedin].filter(link => link?.startsWith('https://')),
  } : null

  return <>
    <a className="skip-link" href="#main">{t('skip')}</a>
    {preview && <aside className="preview-banner">{t('preview')} <a href={`/api/site-preview?exit=1&locale=${locale}`}>{t('exitPreview')}</a></aside>}
    <Header locale={locale} navigation={links(header.menu, visible)} labels={headerLabels} logo={logo} preview={preview}
      socials={<Social company={company} label={t('social')} />} action={<Action action={visibleAction(header.action, visible, popup)} popup={popup} />} />
    <main id="main">
      {!home && (company.name || page.hero?.title) && <h1 className="screen-reader">{company.name || page.hero?.title}</h1>}
      {home && <HeroCarousel {...animations}
        label={page.hero?.title || t('carousel')} description={t('carousel')} slideLabel={t('slide')}
        slideNumbers={site.hero.map((_, index) => t('slideNumber', { current: index + 1, total: site.hero.length }))}
        slides={site.hero.map((slide, index) => <div key={slide.id} className="hero-panel">
          <Picture image={slide.image} className="hero-image" fill sizes="100vw" preload={index === 0} />
          <div className="hero-content">
            <Paragraph className="eyebrow" value={slide.eyebrow} />
            {index === 0 ? <h1>{lines(slide.title)}</h1> : <h2 className="hero-title">{lines(slide.title)}</h2>}
            <Paragraph className="hero-description" value={slide.description} />
            <div className="hero-actions"><Action action={visibleAction(slide.primary, visible, popup)} popup={popup} arrow="→" /><Action action={visibleAction(slide.secondary, visible, popup)} className="button button-dark" popup={popup} /></div>
          </div>
        </div>)}
      />}
      {visible.has('partners') && <Marquee {...animations} title={page.partners?.eyebrow} label={page.partners?.title || t('partners')} region={t('partners')}
        items={site.partners.map(item => <Picture key={item.id} image={item.image} alt={typeof item.image === 'object' ? item.image?.alt || item.title : item.title} sizes="120px" />)}
      />}
      <ContentSections site={site} visible={visible} popup={popup} />
      {page.contact?.enabled && <section className="section contact-section" id="contact" aria-labelledby={page.contact.title ? 'contact-title' : undefined}>
        <div className="contact-layout">
          <div>
            <Title heading={page.contact} id="contact-title" />
            <Paragraph className="contact-description" value={page.contact.description} />
            {contacts.length > 0 && <dl className="contact-details">
              {contacts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.href ? <a href={item.href}>{item.value}</a> : item.value}</dd></div>)}
            </dl>}
          </div>
          {mainForm ? <NextIntlClientProvider locale={locale} messages={await getMessages({ locale })}><ContactForm source="main" {...formProps} /></NextIntlClientProvider> : null}
        </div>
      </section>}
    </main>
    <Footer site={site} labels={footerLabels} locale={locale} visible={visible} policy={policy} popup={popup} />
    {popup ? <NextIntlClientProvider locale={locale} messages={await getMessages({ locale })}><QuickContact quick={contactSettings.quick} {...formProps} /></NextIntlClientProvider> : null}
    {!preview && organization && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />}
  </>
}
