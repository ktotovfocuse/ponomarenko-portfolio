import { useEffect, useState } from 'react'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { contacts, figma, headHunterResumeUrl, processTopics, projects, type Filter, type Language, type Project } from './content'
import { copy, localize } from './i18n'
import { Icon } from './components/Icon'
import { ContactLinks } from './components/ContactLinks'
import { ArtIcon } from './components/ArtIcon'
import { ProjectCover, Projects } from './components/Projects'
import { About, ProfileOverview } from './components/About'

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
          <ArtIcon name={icon} />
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
      {processTopics.map(process => <article className="process-card" key={process.name[0]}>
        <ArtIcon name={process.icon} />
        <h3>{localize(process.name, language)}</h3>
        <ul>{process.topics.map(topic => <li key={topic[0]}>{localize(topic, language)}</li>)}</ul>
      </article>)}
    </div>
    <p className="process-note">{t.processNote}</p>
  </section>
}

function ProjectPage({ project, language }: { project: Project; language: Language }) {
  const t = copy[language]
  return <article className="case">
    <a className="case-back" href="#projects"><Icon name="back" />{t.back}</a>
    <p className="project-category">{t.filters[project.category]} · {project.role}</p>
    <h1>{localize(project.name, language)} · {localize(project.title, language)}</h1>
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
  const project = projects.find(item => hash === `#/projects/${item.slug}`)
  const t = copy[language]

  useEffect(() => {
    if (project) return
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
  }, [project])

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const id = hash.slice(1)
    if (project) window.scrollTo({ top: 0, behavior: 'instant' })
    else if (['home', 'projects', 'processes', 'about', 'contact', 'main'].includes(id)) {
      document.getElementById(id)?.scrollIntoView()
    }
  }, [hash, project])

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
    <Header language={language} theme={theme} section={project ? 'projects' : activeSection}
      toggleLanguage={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
      toggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
    <main id="main" className="container" tabIndex={-1}>
      {project ? <ProjectPage project={project} language={language} /> : <>
        <Hero language={language} />
        <ProfileOverview language={language} />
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
