import type { Site } from '@/lib/site-data'
import { safeHref } from '@/lib/site-shared'

export function Social({ company, label }: { company: Site['company'], label: string }) {
  const profiles = [
    { title: 'Facebook', url: company.facebook, icon: <path fill="currentColor" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.62.77-1.62 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" /> },
    { title: 'Instagram', url: company.instagram, icon: <g fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></g> },
    { title: 'LinkedIn', url: company.linkedin, icon: <path fill="currentColor" d="M5 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm-2 2h4v11H3V10Zm7 0h4v1.5c.8-1 1.8-1.7 3.4-1.7 2.9 0 3.6 1.9 3.6 4.5V21h-4v-6c0-1.3-.5-2-1.6-2-1.2 0-1.4 1-1.4 2v6h-4V10Z" /> },
  ].filter(profile => safeHref(profile.url))
  return profiles.length > 0 && <div className="header-socials" aria-label={label}>
    {profiles.map(({ title, url, icon }) => <a className="social-link" key={title} href={url!} aria-label={title} title={title}>
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
    </a>)}
  </div>
}
