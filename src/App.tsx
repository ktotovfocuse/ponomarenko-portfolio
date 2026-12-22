import { aiSlugs, aiStories } from './components/ai-stories'
import { AiProjects, AiCase } from './components/AiProjects'
import { BrandMark } from './components/BrandMark'
import { useEffect, useState } from 'react'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { SiteFooter } from './components/SiteFooter'
import { CompanyMarquee } from './components/CompanyMarquee'
import { useScrollReveal } from './hooks/useScrollReveal'
import { contacts, figma, headHunterResumeUrl, projects, type Filter, type Language, type Project } from './content'
import { copy, localize } from './i18n'
import { Icon } from './components/Icon'
import { ContactLinks } from './components/ContactLinks'
import { ArtIcon } from './components/ArtIcon'
import { ProjectStudy } from './components/CaseVisual'
import { Projects } from './components/Projects'
import { About, ProfileOverview } from './components/About'
import { X5Case } from './components/X5Case'
import { SeeTooCase } from './components/SeeTooCase'
import { MagnitFoodCase } from './components/MagnitFoodCase'
import { VtbCase } from './components/VtbCase'
import { BeelineCase } from './components/BeelineCase'
import { GoMoneyCase } from './components/GoMoneyCase'
import { MagnitCheckoutCase } from './components/MagnitCheckoutCase'
import { MagnitParcelsCase } from './components/MagnitParcelsCase'

import { Career, Leadership, LeadActions } from './components/LeadHome'

const lead = new URLSearchParams(location.search).get('concept') === 'lead'

type Theme = 'light' | 'dark'

function stored(key: string) {
  try { return localStorage.getItem(`portfolio.${key}`) } catch { return null }
}

function persist(key: string, value: string) {
  try { localStorage.setItem(`portfolio.${key}`, value) } catch { /* Settings still work in memory. */ }
}

function Header({ language, theme, toggleLanguage, toggleTheme }: {
  language: Language; theme: Theme; toggleLanguage: () => void; toggleTheme: () => void
}) {
  const t = copy[language]
  return <header className="header">
    <div className="container header-inner">
      <a className="brand" href="#home" aria-label={`${t.name} — ${language === 'ru' ? 'На главную' : 'Home'}`}>
        <BrandMark />
        <span className="brand-copy"><span>Head of Design</span><small>{language === 'ru' ? 'с 2015 года' : 'since 2015'}</small></span>
      </a>
      <div className="settings">
        <button className="setting language" type="button" onClick={toggleLanguage} aria-label={t.language}>
          <Icon name="globe" size={22} /><span>{language === 'ru' ? 'RU' : 'EN'}</span>
        </button>
        <button className="setting" type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? t.light : t.dark}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={24} />
        </button>
      </div>
    </div>
  </header>
}

function Hero({ language }: { language: Language }) {
  const t = copy[language]
  const reducedMotion = useReducedMotion()
  return <section id="home" className={lead ? "hero lead-hero" : "hero"} aria-labelledby="hero-title">
    <div className="hero-copy">
      {lead && <p className="availability">{language === 'ru' ? 'Открыт к предложениям' : 'Open to opportunities'}</p>}
      <h1 id="hero-title">{t.name}<span>.</span></h1>
      <p className="hero-level">Product Designer &amp; Design Lead</p>
      <p className="hero-intro">{lead ? (language === 'ru' ? '12 лет проектирую цифровые продукты. Запускаю сервисы с нуля, развиваю дизайн-системы и руковожу командами.' : 'I’ve spent 12 years designing digital products. I launch services, build design systems and lead teams.') : t.intro}</p>
      {lead ? <LeadActions language={language} /> : <div className="hero-actions">
        <ContactLinks language={language} />
        <div className="hero-resume-links">
          <a className="button button--plain" href={`${import.meta.env.BASE_URL}resume-${language}.txt`} aria-label={t.resumeLabel} download>
            <ArtIcon name="resume" />{t.resume}
          </a>
          <span className="resume-divider" aria-hidden="true" />
          <a className="button button--plain" href={headHunterResumeUrl} target="_blank" rel="noreferrer">
            <ArtIcon name="hh" className="art-icon hh-logo" />
            {t.headHunterResume}<Icon name="external" size={16} />
          </a>
        </div>
      </div>}
    </div>
    <motion.div className="hero-art"
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.55 }}>
      <div className="print-stack">
        {['river', 'garden'].map(photo => (
          <div className={`instant-print print-${photo}`} key={photo}>
            <img src={`${import.meta.env.BASE_URL}art/pavel-${photo}.webp`} alt="" width="900" height="900" />
          </div>
        ))}
        <div className="instant-print print-front">
          <div className="print-window">
            <img src={`${import.meta.env.BASE_URL}art/pavel-portrait.webp`} alt={t.portrait}
              width="2000" height="1333" fetchPriority="high" />
          </div>
        </div>
      </div>
    </motion.div>
  </section>
}

function ProjectPage({ project, language }: { project: Project; language: Language }) {
  const t = copy[language]
  if (project.slug === 'x5') return <X5Case language={language} />
  if (project.slug === 'magnit-restaurants') return <MagnitFoodCase project={project} language={language} />
  if (project.slug === 'vtb') return <VtbCase language={language} />
  if (project.slug === 'beeline') return <BeelineCase language={language} />
  if (project.slug === 'go-money') return <GoMoneyCase project={project} language={language} />
  if (project.slug === 'magnit-checkout') return <MagnitCheckoutCase language={language} />
  if (project.slug === 'magnit-parcels') return <MagnitParcelsCase project={project} language={language} />
  if (project.slug === 'seetoo') return <SeeTooCase language={language} />
  return <article className="case">
    <a className="case-back" href="#projects"><Icon name="back" />{t.back}</a>
    <p className="project-category">{t.filters[project.category]} · {project.role}</p>
    <h1>{localize(project.name, language)} · {localize(project.title, language)}</h1>
    <p className="case-description">{localize(project.description, language)}</p>
    <ProjectStudy key={project.slug} id={project.slug} language={language} />
    <a className="button button--plain" href={figma(project.node)} target="_blank" rel="noreferrer">{t.caseSource}<Icon name="external" /></a>
  </article>
}

export function App() {
  const [language, setLanguage] = useState<Language>(() => stored('language') === 'en' ? 'en' : 'ru')
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = stored('theme')
    if (saved === 'light' || saved === 'dark') return saved
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const [selection, setSelection] = useState<Filter[]>([])
  const [hash, setHash] = useState(window.location.hash)
  const [headerHidden, setHeaderHidden] = useState(false)
  const projectHash = ['#/projects/seetoo-booking', '#/projects/seetoo-admin'].includes(hash) ? '#/projects/seetoo' : hash
  const mergedHash = ['#/projects/magnit-post-checkout', '#/projects/magnit-cosmetic'].includes(projectHash) ? '#/projects/magnit-checkout' : projectHash
  const resolvedHash = mergedHash === '#/projects/magnit-restaurants-admin' ? '#/projects/magnit-restaurants' : mergedHash
  const projectRoute = resolvedHash.replace(/^#\/projects\/(x5|seetoo)-preview$/, '#/projects/$1')
  const project = projects.find(item => projectRoute === `#/projects/${item.slug}`)
  const allProjectsPage = hash === '#/projects'
  const ai = lead ? aiSlugs.find(slug => hash === '#/ai/'+slug) : undefined
  const revealRef = useScrollReveal(ai ?? project?.slug ?? (allProjectsPage ? 'all-projects' : 'home'))
  const t = copy[language]

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('in-view', entry.isIntersecting)
    })
    document.querySelectorAll('#contact, #about').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [project, ai, allProjectsPage])

  useEffect(() => {
    let previous = window.scrollY
    const onScroll = () => {
      const current = window.scrollY
      if (current < 80 || current < previous - 6) setHeaderHidden(false)
      else if (current > previous + 6 && current > 160) setHeaderHidden(true)
      previous = current
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const id = hash === '#processes' ? 'about' : hash.slice(1)
    if (project || ai || allProjectsPage) window.scrollTo({ top: 0, behavior: 'instant' })
    else if (['home', 'projects', 'processes', 'ai', 'career', 'leadership', 'about', 'contact', 'main'].includes(id)) {
      document.getElementById(id)?.scrollIntoView()
    }
  }, [hash, project, ai, allProjectsPage])

  useEffect(() => {
    persist('language', language)
    document.documentElement.lang = language
    const story = ai && aiStories(language)[ai]
    document.title = story ? story.title + ' | ' + t.name : project ? `${localize(project.name, language)} · ${localize(project.title, language)} | ${t.name}` : `${t.name} — Product Designer`
    document.querySelector('meta[name="description"]')?.setAttribute('content', story ? story.intro : project ? localize(project.description, language) : t.description)
  }, [language, project, ai, t])

  useEffect(() => {
    persist('theme', theme)
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171515' : '#ffffff')
  }, [theme])

  return <MotionConfig reducedMotion="user">
    <a className="skip" href="#main" onClick={event => {
      event.preventDefault()
      document.getElementById('main')?.focus()
    }}>{t.skip}</a>
    <div className={headerHidden ? 'header-shell header-shell--hidden' : 'header-shell'}>
      <Header language={language} theme={theme}
        toggleLanguage={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
        toggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
    </div>
    <main ref={revealRef} id="main" className="container" tabIndex={-1}>
      {ai ? <AiCase key={ai} slug={ai} language={language}/> : project ? <ProjectPage project={project} language={language} /> : allProjectsPage ? <div className="all-projects-page">
        <a className="case-back" href="#projects"><Icon name="back" />{t.back}</a>
        <Projects language={language} selection={selection} setSelection={setSelection} allPage />
      </div> : <>
        <Hero language={language} />
        <CompanyMarquee language={language} />
        <Projects language={language} selection={selection} setSelection={setSelection} lead={lead} />
        {lead && <AiProjects language={language} />}
        {lead && <Career language={language} />}
        <About language={language} lead={lead} />
        {lead && <Leadership language={language} />}
        <ProfileOverview language={language} />
      </>}
    </main>
    <SiteFooter language={language} resetFilters={() => setSelection([])} lead={lead && !ai && !project && !allProjectsPage} />
    {!ai && <a className="floating-telegram" href={`https://t.me/${contacts.telegram}`} target="_blank" rel="noreferrer" aria-label={t.floatingTelegram}>
      <ArtIcon name="telegram" /><span>{t.floatingTelegram}</span>
    </a>}
  </MotionConfig>
}
