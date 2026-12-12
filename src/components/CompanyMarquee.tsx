import type { Language } from '../content'
import vtb from '../assets/company-logos/vtb.svg?raw'
import x5 from '../assets/company-logos/x5.svg?raw'
import pyaterochka from '../assets/company-logos/pyaterochka.svg?raw'
import magnit from '../assets/company-logos/magnit.svg?raw'
import beeline from '../assets/company-logos/beeline.svg?raw'
import wildberries from '../assets/company-logos/wildberries.svg?raw'
import cosmetic from '../assets/company-logos/magnit-cosmetic.svg?raw'
import mvideo from '../assets/company-logos/mvideo.svg?raw'

const companies = [
  { name: 'ВТБ', svg: vtb, className: 'vtb' },
  { name: 'X5', svg: x5, className: 'x5' },
  { name: 'Пятёрочка', svg: pyaterochka },
  { name: 'Магнит', svg: magnit },
  { name: 'Билайн', svg: beeline },
  { name: 'Wildberries', svg: wildberries },
  { name: 'Магнит Косметик', svg: cosmetic, className: 'cosmetic' },
  { name: 'IYNO', className: 'iyno' },
  { name: 'Dream Flat', className: 'dream-flat' },
  { name: 'М.Видео', svg: mvideo },
]

export function CompanyMarquee({ language }: { language: Language }) {
  const ru = language === 'ru'
  return <section className="company-section" aria-label={ru ? 'Компании, в которых я работал' : 'Companies I’ve worked with'}>
    <div className="company-window">
      <div className="company-track">
        {[0, 1].map(copy => <ul className="company-list" key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {companies.map(company => <li className={`company-logo company-logo--${company.className ?? 'wide'}`} key={company.name}>
            <span className="sr-only">{company.name}</span>
            {company.svg ? <span className="company-vector" aria-hidden="true" dangerouslySetInnerHTML={{ __html: company.svg }} />
              : <span className="company-wordmark" aria-hidden="true">{company.name}</span>}
          </li>)}
        </ul>)}
      </div>
    </div>
  </section>
}
