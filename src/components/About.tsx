import { WorkIcon } from './WorkIcon'
import { HeadingText } from './HeadingText'
import { WorkSample } from './WorkSample'
import { useEffect, useRef, useId } from 'react'
import { portfolioFigmaUrl, professionalProfile, projects, type Language } from '../content'
import { articlesUrl, copy } from '../i18n'
import { Icon } from './Icon'
import './work-path.css'

function Laurel({ right = false }: { right?: boolean }) {
  const id = useId()
  return <svg className={right ? 'overview-laurel overview-laurel--right' : 'overview-laurel'}
    viewBox="0 0 54 100" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="0" x2="1" y1="0" y2="0.5">
        <stop stopColor="#68686c"/><stop offset=".48" stopColor="#3c3c40"/>
        <stop offset=".52" stopColor="#303034"/><stop offset="1" stopColor="#131316"/>
      </linearGradient>
    </defs>
    <path d="M20 24Q8 62 45 80Q57 94 37 96" fill="none" stroke="#27272a" strokeWidth="3" strokeLinecap="round"/>
    {[[20,35,0],[22,53,-30],[30,70,-55],[48,79,-90]].map(([x,y,angle]) =>
      <path key={y} transform={`translate(${x} ${y}) rotate(${angle})`} fill={`url(#${id})`}
        d="M0 0Q-20-15 0-34Q20-15 0 0Z"/>
    )}
  </svg>
}

export function ProfileOverview({ language }: { language: Language }) {
  const { employerChoice, description, experience, projects: projectLabel } = copy[language].overview
  const { yearsOfExperience } = professionalProfile

  return <section className="profile-overview" aria-labelledby="profile-overview-title">
    <div className="overview-award">
      <Laurel />
      <h2 id="profile-overview-title">{employerChoice}</h2>
      <Laurel right />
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

const takeaways: Record<string, string[]> = {
  research: ['Покупатели видят все товары в одной корзине.', 'Shoppers can see every item in one cart.'],
  book: ['Оба MVP передал в разработку.', 'Both MVPs went into development.'],
  layers: ['Гость может пройти весь путь от брони до оплаты в приложении.', 'Guests can book, order and pay in one app.'],
  code: ['Один компонент работает в трёх брендах.', 'One component serves three brands.'],
  rocket: ['Если курьера нет, человеку нужен понятный следующий шаг.', 'When no courier is available, people need a clear next step.'],
  team: ['На ревью важно объяснить решение, чтобы коллега мог применить его сам.', 'Explain the reasoning in reviews so teammates can apply it independently.'],
}

export function About({ language, lead = false }: { language: Language; lead?: boolean }) {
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
      <h2 className="section-title" id="about-title"><HeadingText text={t.about} accentStart={1} accentCount={2}/></h2>
      <p className="about-lead">{profile.lead}</p>
    </div>
    <div className="work-path">
      {profile.sections.map(step => <details data-brand={lead ? step.project.split("-")[0] : undefined} key={step.icon} name="work-examples">
        <summary onClick={event => alignExample(event.currentTarget)}>
          <WorkIcon name={step.icon}/>
          <span className="work-label">{step.label}</span>
          <span className="work-short-label">{step.shortLabel}</span>
          <span className="work-client">{step.link.split(' · ')[0]}</span>
          <span className="work-toggle" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M3 10h14"/><path d="M10 3v14"/></svg></span>
        </summary>
        <div className="work-clip">
          <div className="work-content">
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {lead && <div className="step-result">{takeaways[step.icon][language === 'ru' ? 0 : 1]}</div>}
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
