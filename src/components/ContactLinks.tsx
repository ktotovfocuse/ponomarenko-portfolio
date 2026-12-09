import { contacts, portfolioFigmaUrl, type Language } from '../content'
import { copy } from '../i18n'
import { ArtIcon } from './ArtIcon'
import { Icon } from './Icon'
import { FigmaIcon } from './FigmaIcon'

export function ContactLinks({ language, detailed = false }: { language: Language; detailed?: boolean }) {
  const t = copy[language]
  const methods = [
    { icon: 'telegram', label: 'Telegram', address: `@${contacts.telegram}`, href: `https://t.me/${contacts.telegram}`, external: true },
    { icon: 'mail', label: t.email, address: contacts.email, href: `mailto:${contacts.email}`, external: false },
    { icon: 'figma', label: t.figma, address: t.profile.figma, href: portfolioFigmaUrl, external: true },
  ] as const

  return <div className={detailed ? 'contact-methods' : 'contact-links'} role="group" aria-label={t.message}>
    {methods.map(({ icon, label, address, href, external }) =>
      <a key={icon} className={detailed ? 'contact-method' : `button button--plain ${icon}-link`}
        href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
        {icon === 'figma' ? <FigmaIcon /> : <ArtIcon name={icon} />}
        {detailed ? <>
          <span className="contact-method-copy">
            <span className="contact-method-label">{label}</span>
            <span className="contact-method-address">{address}</span>
          </span>
          <span className="contact-method-arrow"><Icon name="external" size={18} /></span>
        </> : label}
      </a>
    )}
  </div>
}
