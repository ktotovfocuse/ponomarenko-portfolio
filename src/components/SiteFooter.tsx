import { contacts, portfolioFigmaUrl, type Language } from '../content'
import { copy } from '../i18n'
import { Icon } from './Icon'

export function SiteFooter({ language }: { language: Language }) {
  const t = copy[language]
  const ru = language === 'ru'
  const links = [
    { label: 'Telegram', detail: `@${contacts.telegram}`, href: `https://t.me/${contacts.telegram}` },
    { label: ru ? 'Почта' : 'Email', detail: contacts.email, href: `mailto:${contacts.email}` },
    { label: 'Figma', detail: ru ? 'Портфолио и макеты' : 'Portfolio and designs', href: portfolioFigmaUrl },
    { label: 'LinkedIn', detail: ru ? 'Профессиональная сеть' : 'Professional network', href: contacts.linkedin },
  ]
  return <footer id="contact" className="site-footer" aria-labelledby="footer-contact-title">
    <div className="container">
      <div className="site-footer-content">
        <div className="site-footer-intro">
          <p className="site-footer-label">{t.contact}</p>
          <h2 id="footer-contact-title">{t.contactTitle}<span>.</span></h2>
          <p className="site-footer-note">{t.contactNote}</p>
        </div>
        <div className="site-footer-links" role="group" aria-label={t.message}>
          {links.map(link => <a key={link.label} href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}>
            <span><span className="site-footer-link-label">{link.label}</span><span className="site-footer-link-detail">{link.detail}</span></span>
            <Icon name="external" size={21} />
          </a>)}
        </div>
      </div>
      <div className="site-footer-bottom"><span>© {t.name}</span><a href="#home">{t.up}<Icon name="external" size={14} /></a></div>
    </div>
  </footer>
}
