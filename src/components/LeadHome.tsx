import { HeadingText } from './HeadingText'
import { useState } from 'react'
import { contacts, headHunterResumeUrl, portfolioFigmaUrl, type Language } from '../content'
import { copy } from '../i18n'
import { ArtIcon } from './ArtIcon'
import { Icon } from './Icon'
import vtbScreen from '../assets/career/vtb.jpg'
import iynoScreen from '../assets/career/iyno.jpg'
import beelineScreen from '../assets/career/beeline.jpg'
import './lead-home.css'

type Props = { language: Language }
const logos = import.meta.glob<string>('../assets/brands/*', { eager:true, query:'?url', import:'default' })

export function LeadActions({language}: Props) {
  const t = copy[language]
  return <div className="hero-actions lead-actions">
    <div>
      <a className="button telegram-link" href={'https://t.me/'+contacts.telegram} target="_blank" rel="noreferrer"><ArtIcon name="telegram"/>Telegram</a>
      <a className="button button--plain" href={import.meta.env.BASE_URL+'resume-'+language+'.txt'} download><ArtIcon name="resume"/>{t.resume}</a>
    </div>
    <div className="lead-social">
      <a href={'mailto:'+contacts.email}>{t.email}<Icon name="external" size={14}/></a>
      <a href={portfolioFigmaUrl} target="_blank" rel="noreferrer">Figma<Icon name="external" size={14}/></a>
      <a href={headHunterResumeUrl} target="_blank" rel="noreferrer">hh.ru<Icon name="external" size={14}/></a>
    </div>
  </div>
}

const companyLogo = (file:string) => logos['../assets/brands/'+file]

const art = import.meta.env.BASE_URL + 'art/'
const historyItems = [
  {name:'SeeToo', logo:'seetoo.webp', project:'seetoo', screens:[art+'seetoo/home.webp', art+'seetoo/venue.webp', art+'seetoo/booking.webp'], role:'Product Designer',
    ru:'Спроектировал приложение для гостей и панель для ресторанов. За восемь месяцев прошли путь от первых прототипов до публикации приложения в сторах.',
    en:'I designed the guest app and restaurant dashboard. We went from prototypes to an app store launch in eight months.'},
  {name:'X5 Tech', logo:'x5.webp', project:'x5', screens:[], role:'Team Lead · Design System',
    ru:'Руководил командой из восьми человек. Мы объединили три торговые сети в одной дизайн-системе и вдвое сократили трудозатраты на iOS и Android.',
    en:'I led a team of eight. We brought three retail brands into one design system and halved development effort on iOS and Android.'},
  {name:'Магнит', logo:'magnit.svg', project:'magnit-checkout', screens:[art+'magnit-food-restaurants.png', art+'magnit-food-menu.png', art+'magnit-food-cart.png'], role:'Product Designer',
    ru:'Выяснил, почему покупатели теряли товары при переходе между магазинами. Объединил корзины за три месяца. Конверсия выросла, жалоб на пропажу товаров стало меньше.',
    en:'I found out why shoppers lost track of items when switching stores. We unified the carts in three months. Conversion rose and complaints fell.'},
  {name:'ВТБ', logo:'vtb.svg', project:'vtb', screens:[vtbScreen], role:'Team Lead',
    ru:'Самостоятельно переработал весь интерфейс «Кабинета агента». Помог упростить дизайн-систему и автоматизировать часть работы с ней. Подобрал в команду двух дизайнеров.',
    en:'I redesigned the entire agent portal on my own, helped simplify the design system and automate parts of the workflow, and recruited two designers.'},
  {name:'IYNO', logo:'iyno.webp', project:'iyno', screens:[iynoScreen], role:'UX/UI Designer',
    ru:'Проектировал интерфейсы для строительных проектов. В одном сервисе команда могла работать с проектом здания и учитывать расходы на строительство.',
    en:'I designed interfaces for construction teams to work on building designs and track costs in one service.'},
  {name:'Билайн', logo:'beeline.svg', project:'beeline', screens:[beelineScreen], role:'Product Designer',
    ru:'Спроектировал сервис, в котором сотрудники «Билайна» могут заказать справку о доходах или с места работы.',
    en:'I designed a service for Beeline employees to request proof of income or employment.'},
] as const

export function Career({language}: Props) {
  const [index, select] = useState(0)
  const ru = language === 'ru'
  const active = historyItems[index]
  const name = (i:number) => ru ? historyItems[i].name : ['SeeToo','X5 Tech','Magnit','VTB','IYNO','Beeline'][i]
  return <section className="section" id="career" aria-labelledby="career-title">
    <h2 className="section-title" id="career-title"><HeadingText text={ru ? 'Опыт работы' : 'Work experience'}/></h2>
    <div className="career-layout">
      <div className="filter-track" role="group" aria-labelledby="career-title">
        <div className="filter-row career-picker">
        {historyItems.map((job,i) => <button className="filter" type="button" key={job.name} aria-pressed={i===index} onClick={()=>select(i)}>
          <span className="career-mark" data-company={job.project}>
            <img src={companyLogo(job.logo)} alt=""/>
          </span>
          {name(i)}
        </button>)}
        </div>
      </div>
      <div className="career-panel" aria-live="polite">
        <div className="career-copy">
        {historyItems.map((item,i) => <article key={item.name} aria-hidden={i!==index}>
          <div className="career-logo" data-company={item.project}><img src={companyLogo(item.logo)} alt={name(i)}/></div>
          <h3>{item.role}</h3>
          <p>{item[language]}</p>
          <a className="about-link" href={'#/projects/'+item.project}>{ru ? 'Смотреть проект' : 'View project'} <Icon name="external" size={16}/></a>
        </article>)}
        </div>
        <div className="career-preview" data-company={active.project}>
          {active.project === 'x5' ? <a className="device-laptop" href="#/projects/x5" aria-label={ru ? 'Дизайн-система X5' : 'X5 design system'}>
            <img src={art + 'devices/x5.webp'} alt=""/>
          </a> : active.screens.map((src,i) =>
            <a className={active.screens.length > 1 ? 'device-phone' : 'device-laptop'} key={src} href={src} target="_blank" rel="noreferrer">
              <img src={art + 'devices/' + active.project + (active.screens.length > 1 ? '-' + i : '') + '.webp'} alt={name(index) + (ru ? ' · Макет ' : ' · Design ') + (i+1)}/>
            </a>
          )}
        </div>
      </div>
    </div>
  </section>
}

export function Leadership({language}: Props) {
  const cards = (language === 'ru' ? [
    ['meeting','Собираю команды','В ВТБ нашёл двух дизайнеров. В X5 выстроил адаптацию новичков, чтобы они быстрее освоили библиотеку и правила команды.'],
    ['startups','Помогаю расти','На ревью разбираем, почему выбрали решение и как его проверить. В X5 один дизайнер вырос до Middle, другой до Senior.'],
    ['desk','Выстраиваю процессы','В X5 ввёл дизайн-ревью и описал, как выпускать новые версии библиотеки. Вместе с разработчиками проверяю компоненты перед релизом.'],
  ] : [
    ['meeting','Building teams','I hired two designers at VTB. At X5 I set up onboarding to help new hires learn the library and team practices.'],
    ['startups','Growing talent','In reviews we discuss why we chose a solution and how to test it. At X5 one designer advanced to mid-level and another to senior.'],
    ['desk','Working together','I introduced design reviews and documented library releases at X5. I check components with engineers before release.'],
  ]) satisfies ['meeting' | 'startups' | 'desk', string, string][]
  return <section className="section" id="leadership">
    <h2 className="section-title"><HeadingText text={language==='ru' ? 'Как я развиваю дизайнеров' : 'How I help designers grow'} accentStart={1} accentCount={2}/></h2>
    <div className="lead-cards">{cards.map(([icon,title,text])=><article key={icon}>
      <ArtIcon name={icon}/>
      <h3>{title}</h3><p>{text}</p>
    </article>)}</div>
  </section>
}
