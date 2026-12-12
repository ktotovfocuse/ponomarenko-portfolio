import { useEffect, useState } from 'react'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { CompanyMarquee } from './components/CompanyMarquee'
import { useScrollReveal } from './hooks/useScrollReveal'
import { contacts, figma, headHunterResumeUrl, processTopics, projects, type Filter, type Language, type Project } from './content'
import { copy, localize } from './i18n'
import { Icon } from './components/Icon'
import { ContactLinks } from './components/ContactLinks'
import { ArtIcon } from './components/ArtIcon'
import { ProjectCover, Projects } from './components/Projects'
import { About, ProfileOverview } from './components/About'
import { X5Case } from './components/X5Case'
import { SeeTooCase } from './components/SeeTooCase'
import { MagnitFoodCase } from './components/MagnitFoodCase'
import { MagnitParcelsCase } from './components/MagnitParcelsCase'

type Theme = 'light' | 'dark'

const headHunterResume = import.meta.env.VITE_HEADHUNTER_RESUME_URL || headHunterResumeUrl

const navigation = [
  { section: 'projects', label: 'work', icon: 'projects' },
  { section: 'processes', label: 'processes', icon: 'processes' },
  { section: 'about', label: 'about', icon: 'about' },
  { section: 'contact', label: 'contact', icon: 'mail' },
] as const

function stored(key: string) {
  try { return localStorage.getItem(`portfolio.${key}`) } catch { return null }
}

function persist(key: string, value: string) {
  try { localStorage.setItem(`portfolio.${key}`, value) } catch { /* Settings still work in memory. */ }
}

function Header({ language, theme, section, toggleLanguage, toggleTheme }: {
  language: Language; theme: Theme; section: string; toggleLanguage: () => void; toggleTheme: () => void
}) {
  const t = copy[language]
  return <header className="header">
    <div className="container header-inner">
      <a className="brand" href="#home">
        <img src={`${import.meta.env.BASE_URL}departure-mark.svg`} alt="" width="38" height="38" />
        <span>ponomarenko<span className="brand-dot">.</span></span>
      </a>
      <nav className="main-nav" aria-label={t.navigation}>
        {navigation.map(({ section: target, label, icon }) => <a key={target} href={`#${target}`}
          aria-current={section === target ? 'location' : undefined}>
          <span className={`nav-icon nav-icon--${icon}`} aria-hidden="true">
            <img src={`${import.meta.env.BASE_URL}art/nav-${icon}-3d.png`} alt="" width="160" height="160" decoding="async" />
          </span>
          <span>{t[label]}</span>
        </a>)}
      </nav>
      <div className="settings">
        <button className="setting language" type="button" onClick={toggleLanguage} aria-label={t.language}>
          <Icon name="globe" size={16} /><span>{language === 'ru' ? 'RU' : 'EN'}</span>
        </button>
        <button className="setting" type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? t.light : t.dark}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
        </button>
      </div>
    </div>
  </header>
}

function Hero({ language }: { language: Language }) {
  const t = copy[language]
  const reducedMotion = useReducedMotion()
  return <section id="home" className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="hero-hello"><span aria-hidden="true" />{t.hello}</p>
      <h1 id="hero-title">{t.heroRole}<span>.</span></h1>
      <p className="hero-level">{t.level} <span>Senior / Lead</span></p>
      <p className="hero-intro">{t.intro}</p>
      <div className="hero-actions">
        <ContactLinks language={language} />
        <div className="hero-resume-links">
          <a className="button button--plain" href={`${import.meta.env.BASE_URL}resume-${language}.txt`} aria-label={t.resumeLabel} download>
            <ArtIcon name="resume" />{t.resume}
          </a>
          <span className="resume-divider" aria-hidden="true" />
          <a className="button button--plain" href={headHunterResume} target="_blank" rel="noreferrer">
            {t.headHunterResume}<Icon name="external" size={16} />
          </a>
        </div>
      </div>
    </div>
    <motion.div className="hero-art"
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.55 }}>
      <img src={`${import.meta.env.BASE_URL}art/portrait-red-jacket.webp`} alt={t.portrait}
        width="683" height="1148" fetchPriority="high" />
    </motion.div>
  </section>
}

function Processes({ language }: { language: Language }) {
  const t = copy[language]
  return <section id="processes" className="section process-section" aria-labelledby="processes-title">
    <div className="process-intro">
      <h2 id="processes-title" className="section-title">{t.processes}</h2>
      <p>{t.processIntro}</p>
    </div>
    <div className="process-grid">
      {processTopics.map((process, index) => <article className="process-card" key={process.name[0]}>
        <span className="process-art" aria-hidden="true" style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}art/processes-3d.png)`,
          backgroundPosition: `${(index % 3) * 50}% ${Math.floor(index / 3) * 100}%`,
        }} />
        <h3>{localize(process.name, language)}</h3>
        <ul>{process.topics.map(topic => <li key={topic[0]}>{localize(topic, language)}</li>)}</ul>
      </article>)}
    </div>
  </section>
}

function ProjectPage({ project, language }: { project: Project; language: Language }) {
  const t = copy[language]
  if (project.slug === 'x5') return <X5Case project={project} language={language} />
  if (project.slug === 'magnit-restaurants') return <MagnitFoodCase project={project} language={language} />
  if (project.slug === 'magnit-parcels') return <MagnitParcelsCase project={project} language={language} />
  if (project.slug === 'seetoo') return <SeeTooCase project={project} language={language} />
  return <article className="case">
    <a className="case-back" href="#projects"><Icon name="back" />{t.back}</a>
    <p className="project-category">{t.filters[project.category]} · {project.role}</p>
    <h1>{localize(project.name, language)} · {localize(project.title, language)}</h1>
    <div className="case-coming-soon">
      <h2>{language === 'ru' ? 'Кейс скоро появится' : 'Case study coming soon'}</h2>
      <p>{language === 'ru' ? 'Готовлю подробный рассказ о проекте. Пока можно посмотреть макеты в Figma.' : 'I’m preparing the full project story. In the meantime, you can explore the designs in Figma.'}</p>
    </div>
    <p className="case-description">{localize(project.description, language)}</p>
    <ProjectCover project={project} language={language} />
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
  const [expanded, setExpanded] = useState(false)
  const [hash, setHash] = useState(window.location.hash)
  const [activeSection, setActiveSection] = useState('')
  const [headerHidden, setHeaderHidden] = useState(false)
  const projectHash = ['#/projects/seetoo-booking', '#/projects/seetoo-admin'].includes(hash) ? '#/projects/seetoo' : hash
  const resolvedHash = projectHash === '#/projects/magnit-restaurants-admin' ? '#/projects/magnit-restaurants' : projectHash
  const project = projects.find(item => resolvedHash === `#/projects/${item.slug}`)
  const allProjectsPage = hash === '#/projects'
  const revealRef = useScrollReveal(project?.slug ?? (allProjectsPage ? 'all-projects' : 'home'))
  const t = copy[language]

  useEffect(() => {
    if (project || allProjectsPage) return
    let frame = 0
    const updateSection = () => {
      const marker = document.querySelector('.header')!.getBoundingClientRect().bottom + 80
      let current = ''
      for (const { section } of navigation) {
        const element = document.getElementById(section)
        if (element && element.getBoundingClientRect().top <= marker) current = section
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = 'contact'
      setActiveSection(current)
      frame = 0
    }
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateSection)
    }
    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(document.getElementById('main')!)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    scheduleUpdate()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [project, allProjectsPage])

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
    const id = hash.slice(1)
    if (project || allProjectsPage) window.scrollTo({ top: 0, behavior: 'instant' })
    else if (['home', 'projects', 'processes', 'about', 'contact', 'main'].includes(id)) {
      document.getElementById(id)?.scrollIntoView()
    }
  }, [hash, project, allProjectsPage])

  useEffect(() => {
    persist('language', language)
    document.documentElement.lang = language
    document.title = project ? `${localize(project.name, language)} · ${localize(project.title, language)} | ${t.name}` : `${t.name} — Product Designer`
    document.querySelector('meta[name="description"]')?.setAttribute('content', project ? localize(project.description, language) : t.description)
  }, [language, project, t])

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
      <Header language={language} theme={theme} section={project || allProjectsPage ? 'projects' : activeSection}
        toggleLanguage={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
        toggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
    </div>
    <main ref={revealRef} id="main" className="container" tabIndex={-1}>
      {project ? <ProjectPage project={project} language={language} /> : allProjectsPage ? <div className="all-projects-page">
        <a className="case-back" href="#projects"><Icon name="back" />{t.back}</a>
        <Projects language={language} selection={selection} setSelection={setSelection}
          expanded={expanded} setExpanded={setExpanded} allPage />
      </div> : <>
        <Hero language={language} />
        <ProfileOverview language={language} />
        <CompanyMarquee language={language} />
        <Projects language={language} selection={selection} setSelection={setSelection}
          expanded={expanded} setExpanded={setExpanded} />
        <Processes language={language} />
        <About language={language} />
        <section id="contact" className="section contact-section" aria-labelledby="contact-title">
          <div className="contact-intro">
            <p className="contact-label">{t.contact}</p>
            <h2 className="section-title" id="contact-title">{t.contactTitle}</h2>
            <p className="contact-note">{t.contactNote}</p>
          </div>
          <ContactLinks language={language} detailed />
        </section>
      </>}
    </main>
    <footer className="container footer"><span>© {t.name}</span><a href="#home">{t.up} <Icon name="external" size={14} /></a></footer>
    <a className="floating-telegram" href={`https://t.me/${contacts.telegram}`} target="_blank" rel="noreferrer" aria-label={t.floatingTelegram}>
      <ArtIcon name="telegram" /><span>{t.floatingTelegram}</span>
    </a>
  </MotionConfig>
}
