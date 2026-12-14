import { contacts, headHunterResumeUrl, portfolioFigmaUrl, type Language } from '../content'
import { copy } from '../i18n'
import { Icon } from './Icon'

export function SiteFooter({ language }: { language: Language }) {
  const t = copy[language]
  const profiles = [
    { label: 'Figma', href: portfolioFigmaUrl },
    { label: 'LinkedIn', href: contacts.linkedin },
    { label: 'HeadHunter', href: headHunterResumeUrl },
  ]
  return <footer id="contact" className="site-footer" aria-labelledby="footer-contact-title">
    <div className="container">
      <div className="footer-main">
        <div>
          <p className="site-footer-label">{t.contact}</p>
          <h2 id="footer-contact-title">{t.contactTitle}<span>?</span></h2>
          <p className="site-footer-note">{t.contactNote}</p>
        </div>
        <div className="footer-actions">
          <a href={`https://t.me/${contacts.telegram}`} target="_blank" rel="noreferrer">
            <img className="art-icon" src={import.meta.env.BASE_URL+'art/telegram-footer.png'} alt=""/>
            <span>Telegram<small>@{contacts.telegram}</small></span>
            <Icon name="external" size={20}/>
          </a>
          <a href={`mailto:${contacts.email}`}>
            <img className="art-icon" src={import.meta.env.BASE_URL+'art/nav-mail-3d.png'} alt=""/>
            <span>{t.email}<small>{contacts.email}</small></span>
            <Icon name="external" size={20}/>
          </a>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span>© {t.name}</span>
        <div>{profiles.map(({label,href}) => <a key={label} href={href} target="_blank" rel="noreferrer">
          {label}<Icon name="external" size={15}/>
        </a>)}</div>
        <a href="#home">{t.up}<Icon name="back" size={16}/></a>
      </div>
    </div>
  </footer>
}
