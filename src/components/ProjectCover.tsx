import type { Language, Localized, Project } from '../content'
import { localize } from '../i18n'
import { Icon } from './Icon'
import magnit from '../assets/company-logos/magnit.svg?raw'
import './project-cover.css'

const photos = import.meta.glob<string>('../assets/projects/*.webp', { eager:true, query:'?url', import:'default' })
const logos = import.meta.glob<string>('../assets/brands/*', { eager:true, query:'?url', import:'default' })
const art = import.meta.env.BASE_URL + 'art/'

const highlights: Record<string, Localized> = {
  'magnit-checkout': ['За 3 месяца объединил корзины трёх магазинов. Конверсия в заказ выросла', 'Unified three stores’ carts in 3 months. Checkout conversion increased'],
  x5: ['5 продуктов · −50% трудозатрат на iOS и Android · 8 человек в команде', '5 products · 50% less iOS and Android development effort · Team of 8'],
  seetoo: ['2 платформы с нуля · 8 месяцев до выхода приложения в сторы', '2 platforms from scratch · 8 months to app store launch'],
  'magnit-restaurants': ['2 MVP переданы в разработку · Панель за 5 месяцев, приложение за 6', '2 MVPs handed off · Dashboard in 5 months, app in 6'],
  'magnit-parcels': ['3 месяца на проектирование · Меньше 6 месяцев до запуска PWA', '3 months for design · PWA launched in under 6 months'],
}
const titles: Record<string, Localized> = {
  seetoo: ['Бронь столиков','Table reservations'],
  'magnit-restaurants': ['Готовые блюда','Meal delivery'],
  'go-money': ['Общие расходы','Shared expenses'],
  vtb: ['Работа с лидами','Lead management'],
}
const captions: Record<string, Localized> = {
  gamebrows: ['Три темы для двух продуктов','Three themes for two products'],
  'magnit-parcels': ['От выбора пункта до отправки посылки','From selecting a drop-off point to sending a parcel'],
  'go-money': ['Приложение для взаиморасчётов','An app for splitting bills'],
  beeline: ['Сервис для сотрудников','Employee self-service'],
  vtb: ['Внутренний сервис банка','Internal banking platform'],
  'dream-flat': ['Приложение для создания интерьеров','An app for designing interiors'],
}

function CoverArt({ slug, language }: { slug:string; language:Language }) {
  const ru = language === 'ru'
  const phone = (file:string) => <span className="poster-phone"><img src={art + file} alt="" loading="lazy"/></span>
  switch (slug) {
    case 'x5': return <div className="poster-themes">
      {(ru ? ['Пятёрочка','Перекрёсток','Чижик'] : ['Pyaterochka','Perekrestok','Chizhik']).map(name =>
        <span key={name}>{name}<b>{ru ? 'Продолжить' : 'Continue'} →</b></span>)}
    </div>
    case 'seetoo': return <>{phone('seetoo/venue.webp')}{phone('seetoo-booking.png')}</>
    case 'magnit-restaurants': return phone('magnit-food-restaurants.png')
    case 'magnit-parcels': return <>
      <svg viewBox="0 0 360 200"><path d="M-5 75 C90 15 85 169 183 122 S290 34 370 80" fill="none" stroke="#e30613" strokeWidth="3" strokeDasharray="6 5"/><circle cx="266" cy="73" r="9" fill="#e30613" stroke="white" strokeWidth="4"/></svg>
      {phone('parcel-home.png')}<span className="poster-label">{ru ? 'ПОСЫЛКА' : 'PARCEL'} ↗</span>
    </>
    case 'magnit-checkout': return <div className="poster-count">−　 4　 +</div>
    case 'beeline': return <div className="poster-sheet">2-НДФЛ<i/><i/><i/><b>✓</b></div>
    case 'vtb': return <div className="poster-bars"><i/><i/><i/></div>
    case 'wildberries': return <div className="poster-modes"><span>Aa<i/></span><span>Aa<i/></span></div>
    case 'gamebrows': return <div className="poster-keys"><i>▲</i><i>●</i><i>✕</i></div>
    case 'magnit-system': return <div className="poster-kit"><span>Aa</span><span>♥</span><span>✓</span><span>+　{ru ? 'В корзину' : 'Add to cart'}</span></div>
    case 'go-money': return <div className="poster-cards"><span/><span>GO<i/></span></div>
    case 'dream-flat': return <div className="poster-swatches"><i/><i/><i/><i/></div>
    case 'iyno': return <div className="poster-plan"/>
  }
}

export function ProjectCover({project,language,highlight=false}: {project:Project;language:Language;highlight?:boolean}) {
  const {slug,brand} = project
  const name = localize(project.name,language)
  const whiteMark = slug === 'magnit-restaurants' || slug === 'magnit-checkout'
  const logo = logos['../assets/brands/'+brand+'.svg'] ?? logos['../assets/brands/'+brand+'.webp']
  const photo = photos['../assets/projects/'+(slug === 'seetoo' ? 'seetoo-booking' : slug)+'.webp']
  const caption = (highlight && highlights[slug]) || captions[slug] || project.summary || project.description
  return <div className={'cover poster-'+slug}>
    <div className="poster-stage" aria-hidden="true">
      {['seetoo','magnit-restaurants','magnit-checkout','vtb','gamebrows','dream-flat','iyno'].includes(slug) &&
        <img className="poster-photo" src={photo} alt="" loading="lazy"/>}
      <div className="poster-art"><CoverArt slug={slug} language={language}/></div>
    </div>
    <div className="poster-brand">
      {whiteMark ? <span className="poster-mark" aria-hidden="true" dangerouslySetInnerHTML={{__html:magnit}}/> : logo && <img src={logo} alt="" loading="lazy"/>}
      <span className={logo && !['seetoo','wildberries'].includes(brand) ? 'sr-only' : undefined}>{name}</span>
    </div>
    <span className="poster-arrow"><Icon name="external"/></span>
    <div className="poster-copy">
      <h3>{localize(titles[slug] ?? project.title,language)}</h3>
      <p>{localize(caption,language)}</p>
    </div>
  </div>
}
