import { HeadingText } from './HeadingText'
import { ArtIcon } from './ArtIcon'
import { BrandMark } from './BrandMark'
import { contacts, headHunterResumeUrl, portfolioFigmaUrl, type Language } from '../content'
import { articlesUrl, copy } from '../i18n'
import { Icon } from './Icon'
import './site-footer.css'

export function SiteFooter({ language, lead = false, resetFilters }: { language: Language; lead?: boolean; resetFilters: () => void }) {
  const t = copy[language]
  const ru = language === 'ru'
  const telegram = 'https://t.me/' + contacts.telegram
  return <footer id="contact" className="site-footer" aria-labelledby="footer-contact-title">
    <div className="container">
      <div className="footer-intro">
        <div>
          {lead && <p className="availability">{ru ? 'Открыт к предложениям' : 'Open to opportunities'}</p>}
          <h2 id="footer-contact-title"><HeadingText text={t.contactTitle}/><span className="footer-question">?</span></h2>
          <p>{ru ? 'Напишите пару слов о продукте и команде.' : 'Tell me a little about your product and team.'}</p>
        </div>
        <a className="footer-flight" href={telegram} target="_blank" rel="noreferrer"
          aria-label={ru ? 'Написать в Telegram' : 'Message on Telegram'}>
          <svg viewBox="0 0 300 110" fill="none" aria-hidden="true">
            <path d="M2 88C55 106 133 77 120 37C108 1 59 51 115 76C153 93 198 76 234 45"
              stroke="currentColor" strokeWidth="2" strokeDasharray="4 7" strokeLinecap="round"/>
          </svg>
          <ArtIcon name="airplane" />
        </a>
      </div>
      <div className="footer-links">
        <div>
          <h3>{t.contact}</h3>
          <a href={telegram} target="_blank" rel="noreferrer"><ArtIcon name="telegram"/>Telegram<Icon name="external" size={15}/></a>
          <a href={'mailto:' + contacts.email}><ArtIcon name="envelope"/>{contacts.email}</a>
        </div>
        <div>
          <h3>{ru ? 'Портфолио' : 'Portfolio'}</h3>
          <a href="#/projects" onClick={resetFilters}>{ru ? 'Все проекты' : 'All projects'}<Icon name="forward" size={15}/></a>
          <a href={portfolioFigmaUrl} target="_blank" rel="noreferrer">Figma<Icon name="external" size={15}/></a>
          <a href={articlesUrl} target="_blank" rel="noreferrer">{ru ? 'Статьи на vc.ru' : 'Articles on vc.ru'}<Icon name="external" size={15}/></a>
        </div>
        <div>
          <h3>{ru ? 'Резюме' : 'Résumé'}</h3>
          <a href={headHunterResumeUrl} target="_blank" rel="noreferrer">HeadHunter<Icon name="external" size={15}/></a>
          <a href={contacts.linkedin} target="_blank" rel="noreferrer">LinkedIn<Icon name="external" size={15}/></a>
          <a href={import.meta.env.BASE_URL+'resume-'+language+'.txt'} download aria-label={t.resumeLabel}>{t.resume}<Icon name="down" size={15}/></a>
        </div>
      </div>
      <div className="site-footer-bottom">
        <a href="#home"><BrandMark/>© {t.name}</a>
        <a href="#home">{t.up}<Icon name="up" size={16}/></a>
      </div>
    </div>
  </footer>
}
