import { useEffect, useRef, useState } from 'react'
import { portfolioFigmaUrl, professionalProfile, projects, type Language } from '../content'
import { articlesUrl, copy } from '../i18n'
import { Icon } from './Icon'
import './work-path.css'

export function ProfileOverview({ language }: { language: Language }) {
  const { employerChoice, description, experience, projects: projectLabel } = copy[language].overview
  const { yearsOfExperience } = professionalProfile
  const laurel = `${import.meta.env.BASE_URL}art/laurel-mini.webp`

  return <section className="profile-overview" aria-labelledby="profile-overview-title">
    <div className="overview-award">
      <img className="overview-laurel" src={laurel} alt="" width="48" height="48" />
      <h2 id="profile-overview-title">{employerChoice}</h2>
      <img className="overview-laurel overview-laurel--right" src={laurel} alt="" width="48" height="48" />
    </div>
    <p>{description}</p>
    <dl className="overview-stats">
      <div>
        <dt>{experience}</dt>
        <dd>{yearsOfExperience}</dd>
      </div>
      <div>
        <dt>{projectLabel}</dt>
        <dd>{projects.length}</dd>
      </div>
    </dl>
  </section>
}

function WorkSample({ kind, ru }: { kind: string; ru: boolean }) {
  const [choice, setChoice] = useState(0)
  const [changed, toggle] = useState(false)
  const t = (a: string, b: string) => ru ? a : b
  const options = (names: string[]) => <div className="work-switch">
    {names.map((name,i) => <button key={i} type="button" aria-pressed={i===choice} onClick={() => setChoice(i)}>{name}</button>)}
  </div>
  if (kind === 'research') return <div className="work-sample work-cart">
    {options([t('До объединения','Before'), t('После','After')])}
    <div className="work-receipt" aria-live="polite">
      <strong>{choice ? t('Единая корзина','Unified cart') : changed ? t('Корзина «Магнита»','Grocery cart') : t('Корзина «Косметик»','Cosmetics cart')}</strong>
      {(!!choice || !changed) && <span>{t('Шампунь','Shampoo')}<small>{t('Магнит Косметик','Magnit Cosmetic')}</small></span>}
      {(!!choice || changed) && <span>{t('Молоко','Milk')}<small>{t('Магнит','Magnit')}</small></span>}
      {!choice && <em>{changed ? t('Шампунь в другой корзине','Shampoo is in another cart') : t('Молоко в другой корзине','Milk is in another cart')}</em>}
    </div>
    <label className="work-store">{t('Открыть из','Open from')}
      <select value={changed ? 'food' : 'beauty'} onChange={event => toggle(event.target.value === 'food')}>
        <option value="beauty">{t('Магнит Косметик','Magnit Cosmetic')}</option>
        <option value="food">{t('Магнит','Magnit')}</option>
      </select>
    </label>
  </div>
  if (kind === 'code') return <div className="work-sample work-themes">
    {options(ru ? ['Пятёрочка','Перекрёсток','Чижик'] : ['Pyaterochka','Perekrestok','Chizhik'])}
    <button className="work-action" data-theme-index={choice} aria-pressed={changed} onClick={() => toggle(!changed)}>
      {changed ? t('Готово ✓','Done ✓') : t('Продолжить →','Continue →')}
    </button>
    <small>{t('Смените сеть и нажмите на кнопку','Switch brands and try the button')}</small>
  </div>
  if (kind === 'team') return <div className="work-sample work-team">
    <div className="work-people" aria-hidden="true">
      {Array.from({length:8},(_,i) => <i key={i} data-group={i < 6 ? 'design' : 'editor'} data-highlight={!!choice && i < 2}/>)}
    </div>
    <div aria-live="polite">{choice ? t('Два дизайнера выросли до Middle и Senior','Two designers progressed to mid-level and senior roles') : t('6 дизайнеров и 2 редактора','6 designers and 2 editors')}</div>
    {options([t('Состав','Team'), t('Рост','Growth')])}
  </div>
  if (kind === 'rocket') {
    const states = ru ? [
      ['Ищем курьера','Заказ оплачен. Данные курьера появятся после назначения.'],
      ['Курьер не найден','Поиск завершён. Больше не нужно ждать назначения.'],
      ['Отменить заказ?','При платной отмене показываю стоимость до подтверждения.'],
      ['Заказ отменён','Доставка остановлена.'],
    ] : [
      ['Finding a courier','Paid. Courier details will appear once assigned.'],
      ['No courier found','The search has ended. No need to keep waiting.'],
      ['Cancel delivery?','For paid cancellations, I show the fee before confirmation.'],
      ['Order cancelled','Delivery has stopped.'],
    ]
    return <div className="work-sample work-delivery">
      <small>{t('Пример доставки','Delivery demo')}</small>
      <div aria-live="polite"><strong>{states[choice][0]}</strong><p>{states[choice][1]}</p></div>
      <div className="work-decisions">
        {choice === 0 && <button onClick={() => setChoice(1)}>{t('Нет курьера','No courier')}</button>}
        {choice === 2 && <button onClick={() => setChoice(3)}>{t('Подтвердить','Confirm')}</button>}
        <button onClick={() => setChoice(choice === 0 ? 2 : 0)}>{choice === 0 ? t('Отменить','Cancel') : t('Сначала','Restart')}</button>
      </div>
    </div>
  }
  const planning = kind === 'book'
  const screens = planning ? ['magnit-food-menu.png','magnit-food-admin.png']
    : ['seetoo-booking.png','seetoo-order.png','seetoo-payment.png']
  const notes = planning
    ? [t('Покупатель выбирает блюда из меню','Customers select dishes from the menu'), t('Ресторан принимает заказ в панели','The restaurant accepts the order in its dashboard')]
    : [t('До визита гость выбирает время','Before arrival, choose a time'), t('За столом проверяет заказ','At the table, review the order'), t('В конце ужина оплачивает счёт','After dinner, pay the bill')]
  return <div className="work-sample work-screens">
    {options(planning ? [t('Покупатель','Customer'),t('Ресторан','Restaurant')] : [t('Бронь','Book'),t('Заказ','Order'),t('Оплата','Pay')])}
    <div className="work-device">
      <img key={choice} className={planning && choice === 1 ? 'work-admin' : ''} src={import.meta.env.BASE_URL+'art/'+screens[choice]} loading="lazy" alt=""/>
    </div>
    <small aria-live="polite">{notes[choice]}</small>
  </div>

}

export function About({ language }: { language: Language }) {
  const t = copy[language]
  const profile = t.profile
  const scroll = useRef<AbortController | null>(null)
  useEffect(() => () => scroll.current?.abort(), [])

  function alignExample(summary: HTMLElement) {
    scroll.current?.abort()
    const controller = new AbortController()
    scroll.current = controller
    const { signal } = controller
    for (const event of ['pointerdown', 'wheel', 'touchmove', 'keydown']) {
      window.addEventListener(event, () => controller.abort(), { signal, passive: true })
    }

    const start = summary.getBoundingClientRect().top
    const target = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduced ? 0 : 500
    const started = performance.now()

    // The previous panel can still be shrinking above the selected heading.
    function follow(now: number) {
      if (signal.aborted || !summary.isConnected) return
      const progress = duration ? Math.min(1, Math.max(0, now - started) / duration) : 1
      const top = start + (target - start) * (1 - Math.cos(Math.PI * progress)) / 2
      window.scrollBy({ top: summary.getBoundingClientRect().top - top, behavior: 'instant' })
      if (progress < 1) requestAnimationFrame(follow)
      else controller.abort()
    }
    requestAnimationFrame(follow)
  }
  return <section id="about" className="section about-section" aria-labelledby="about-title">
    <div className="about-heading">
      <h2 className="section-title" id="about-title">{t.about}</h2>
      <p className="about-lead">{profile.lead}</p>
    </div>
    <div className="work-path">
      {profile.sections.map((step,i) => <details key={step.icon} name="work-examples" open={i===0}>
        <summary onClick={event => alignExample(event.currentTarget)}>
          <span className="work-number">0{i+1}</span>
          <span className="work-label">{step.label}</span>
          <span className="work-short-label">{step.shortLabel}</span>
          <span className="work-client">{step.link.split(' · ')[0]}</span>
          <span className="work-toggle" aria-hidden="true"/>
        </summary>
        <div className="work-clip">
          <div className="work-content">
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <a className="about-link" href={`#/projects/${step.project}`}>{step.link}<Icon name="external" size={16}/></a>
            </div>
            <WorkSample kind={step.icon} ru={language === 'ru'}/>
          </div>
        </div>
      </details>)}
    </div>
    <div className="about-footer">
      <a className="button about-portfolio" href={portfolioFigmaUrl} target="_blank" rel="noreferrer">
        {profile.figma} <Icon name="external" size={16} />
      </a>
      <a className="about-link" href={articlesUrl} target="_blank" rel="noreferrer">
        {profile.articles} <Icon name="external" size={16} />
      </a>
    </div>
  </section>
}
