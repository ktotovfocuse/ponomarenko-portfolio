import { Icon } from './Icon'
import { useEffect } from 'react'
import { contacts, projects } from '../content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import x5Cover from '../assets/projects/x5.webp'
import seeCover from '../assets/projects/seetoo-booking.webp'
import magnitCover from '../assets/projects/magnit-parcels.webp'
import './editorial-concept.css'

const base = import.meta.env.BASE_URL
const asset = (name: string) => `${base}art/${name}`
const caseUrl = (slug: string) => `${base}#/projects/${slug}`

export function EditorialConcept() {
  const ref = useScrollReveal('editorial-concept')
  useEffect(() => { document.title = 'Павел Пономаренко — концепция портфолио'; }, [])
  return <div className="editorial-concept">
    <header className="ed-header">
      <a href={base} className="ed-signature">Павел Пономаренко<span>Product Designer · Head of Design</span></a>
      <a href={`https://t.me/${contacts.telegram}`} target="_blank" rel="noreferrer">Обсудить проект <Icon name="external"/></a>
    </header>
    <main ref={ref}>
      <section className="ed-hero">
        <p className="ed-eyebrow">ПРОДУКТЫ · СИСТЕМЫ · КОМАНДЫ</p>
        <h1>От идеи<br />до работающего<br /><em>продукта.</em></h1>
        <p className="ed-hero-note">Я Павел. Помогаю компаниям находить решения,<br className="ed-desktop-break" /> создавать цифровые продукты и развивать дизайн.</p>
        <div className="ed-hero-bottom"><span>12 лет в продуктовом дизайне</span><a href="#ed-seetoo">Избранные проекты <Icon name="down"/></a><span>Head of Design с 2025</span></div>
      </section>

      <section id="ed-seetoo" className="ed-project">
        <div className="ed-project-cover" style={{backgroundImage:`url(${seeCover})`}}><div className="ed-cover-copy"><p className="ed-eyebrow">01 / СТАРТАП · PRODUCT DESIGN</p><h2>SeeToo</h2><p>Весь вечер в ресторане.<br />В одном приложении.</p></div><a className="ed-cover-link" href={caseUrl('seetoo')} aria-label="Читать кейс SeeToo"><Icon name="external"/></a></div>
        <div className="ed-story x5-body"><section className="ed-story-intro"><span className="ed-eyebrow">ПРОДУКТ С НУЛЯ</span><div><h3>Меньше ожидания.<br />Больше самого вечера.</h3><p>Найти ресторан, забронировать столик, заказать блюда и оплатить счёт онлайн. Спроектировал с нуля приложение для гостей и веб-панель ресторана — две платформы с общей дизайн-системой.</p><a className="ed-text-link" href={caseUrl('seetoo')}>История проекта <Icon name="external"/></a></div></section></div>
        <div className="ed-seetoo-visual"><div className="ed-device-caption"><span className="ed-eyebrow">СЦЕНАРИЙ ГОСТЯ</span><h3>Бронь и заказ.<br /><em>Без лишних шагов.</em></h3><p>От выбора столика до оплаты — через приложение.</p></div><div className="ed-phones"><figure><img src={asset('seetoo-booking.png')} alt="SeeToo: экран бронирования столика" loading="lazy" /></figure><figure><img src={asset('seetoo-order.png')} alt="SeeToo: экран заказа блюд" loading="lazy" /></figure></div></div>
        <div className="ed-results"><div><strong>2 платформы</strong><span>для гостей и ресторанов</span></div><div><strong>1 система</strong><span>дизайна для Web и Mobile</span></div><div><strong>8 месяцев</strong><span>от старта до выхода в сторы</span></div></div>
      </section>

      <section id="ed-magnit" className="ed-project">
        <div className="ed-project-cover" style={{backgroundImage:`url(${magnitCover})`}}><div className="ed-cover-copy"><p className="ed-eyebrow">02 / СЕРВИС ДОСТАВКИ · UX/UI</p><h2>Магнит</h2><p>Посылка в пути.<br />Всё под контролем.</p></div><a className="ed-cover-link" href={caseUrl('magnit-parcels')} aria-label="Читать кейс доставки посылок"><Icon name="external"/></a></div>
        <div className="ed-story x5-body"><section className="ed-story-intro"><span className="ed-eyebrow">ПОНЯТНЫЙ СЕРВИС</span><div><h3>От адреса отправителя<br />до двери получателя.</h3><p>Спроектировал мобильный PWA для отправки посылок. Оформление, оплата, поиск курьера и отслеживание доставки складываются в один последовательный сценарий.</p><a className="ed-text-link" href={caseUrl('magnit-parcels')}>История проекта <Icon name="external"/></a></div></section></div>
        <div className="ed-parcel-visual"><div className="ed-phones"><figure><img src={asset('parcel-home.png')} alt="Магнит: маршрут и оформление доставки" loading="lazy" /></figure><figure><img src={asset('parcel-delivery.png')} alt="Магнит: поиск курьера и текущий заказ" loading="lazy" /></figure></div><div className="ed-device-caption"><span className="ed-eyebrow">МОБИЛЬНЫЙ PWA</span><h3>Статус доставки.<br /><em>Без неизвестности.</em></h3><p>Пользователь видит, где посылка и что произойдёт дальше.</p></div></div>
      </section>

      <section id="ed-x5" className="ed-project">
        <div className="ed-project-cover" style={{backgroundImage:`url(${x5Cover})`}}>
          <div className="ed-cover-copy"><p className="ed-eyebrow">03 / ДИЗАЙН-СИСТЕМА · TEAM LEAD</p><h2>X5</h2><p>Разные продукты.<br />Одно основание.</p></div>
          <a className="ed-cover-link" href={caseUrl('x5')} aria-label="Читать кейс X5"><Icon name="external"/></a>
        </div>
        <div className="ed-story x5-body"><section className="ed-story-intro"><span className="ed-eyebrow">МАСШТАБ И СИСТЕМНОСТЬ</span><div><h3>Объединить три сети.<br />Сохранить характер каждой.</h3><p>Развивал общую дизайн-систему «Пятёрочки», «Перекрёстка» и «Чижика», а также двух внутренних продуктов. Руководил командой из восьми человек и выстраивал совместную работу дизайна и разработки.</p><a className="ed-text-link" href={caseUrl('x5')}>История проекта <Icon name="external"/></a></div></section></div>
        <div className="ed-system-visual">
          <div className="ed-system-top"><span>ОБЩАЯ ДИЗАЙН-СИСТЕМА X5</span><span>Web / iOS / Android</span></div>
          <div className="ed-token-row"><span>Типографика</span><span>Компоненты</span><span>Семантические токены</span></div>
          <div className="ed-brand-row"><div><b>5</b><span>Пятёрочка<small>Тема продукта</small></span></div><div><b>×</b><span>Перекрёсток<small>Тема продукта</small></span></div><div><b>Ч</b><span>Чижик<small>Тема продукта</small></span></div></div>
          <p>Схема архитектуры: общая основа и три темы продуктов</p>
        </div>
        <div className="ed-results"><div><strong>4 месяца</strong><span>до MVP в продакшене</span></div><div><strong>3 + 2</strong><span>продукта на общей системе</span></div><div><strong>−50%</strong><span>трудозатрат на iOS и Android</span></div></div>
      </section>

      <section className="ed-more"><p className="ed-eyebrow">ДРУГИЕ ПРОЕКТЫ</p><h2>Ещё несколько историй.</h2>{['magnit-restaurants','magnit-checkout','wildberries','vtb'].map(slug=>{const p=projects.find(p=>p.slug===slug)!;return <a key={slug} href={caseUrl(slug)}><span>{p.name[0]}</span><span>{p.title[0]}</span><span><Icon name="external"/></span></a>})}<a className="ed-all-projects" href={`${base}#/projects`}>Все проекты <Icon name="external"/></a></section>
      <section className="ed-contact"><p className="ed-eyebrow">ЕСТЬ ЗАДАЧА?</p><h2>Давайте создадим<br /><em>что-то полезное.</em></h2><a href={`https://t.me/${contacts.telegram}`} target="_blank" rel="noreferrer">Написать в Telegram <Icon name="external"/></a><p>Подключусь с нуля и дойду вместе с вами до конца.</p></section>
    </main>
    <footer className="ed-footer"><span>© Павел Пономаренко</span><span>Концепция / редакционная подача</span><a href={base}>Текущая версия <Icon name="external"/></a></footer>
  </div>
}
