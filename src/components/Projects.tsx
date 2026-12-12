import { projects, type Filter, type Language, type Localized, type Project } from '../content'
import { copy, localize } from '../i18n'
import { Icon } from './Icon'

const categories = ['systems', 'product', 'startups'] as const
const audiences = ['b2b', 'b2c'] as const
const platforms = ['mobile', 'desktop'] as const
const chipRows = [['all', ...categories], [...audiences, ...platforms]] as const
const orderedProjects = [
  ...projects.filter(project => project.slug === 'x5'),
  ...projects.filter(project => project.slug !== 'x5' && project.category === 'product'),
  ...projects.filter(project => project.slug !== 'x5' && project.category !== 'product'),
]
const artwork = import.meta.glob<string>('/src/assets/projects/*.webp', {
  eager: true, query: '?url', import: 'default',
})

const featured: Record<string, { title: Localized; result: Localized; screens?: string[] }> = {
  x5: {
    title: ['X5 · Дизайн-система', 'X5 · Design system'],
    result: ['5 продуктов · −50% трудозатрат на iOS и Android · 8 человек в команде', '5 products · 50% less iOS and Android development effort · Team of 8'],
  },
  seetoo: {
    title: ['SeeToo · Бронь столиков', 'SeeToo · Reservations'],
    result: ['2 платформы с нуля · 8 месяцев до выхода приложения в сторы', '2 platforms from scratch · 8 months to app store launch'],
    screens: ['seetoo-booking', 'seetoo-order'],
  },
  'magnit-restaurants': {
    title: ['Магнит · Готовые блюда', 'Magnit · Meal delivery'],
    result: ['2 MVP переданы в разработку · Панель за 5 месяцев, приложение за 6', '2 MVPs handed off · Dashboard in 5 months, app in 6'],
    screens: ['magnit-food-restaurants', 'magnit-food-menu'],
  },
  'magnit-parcels': {
    title: ['Магнит · Доставка посылок', 'Magnit · Parcel delivery'],
    result: ['3 месяца на проектирование · Меньше 6 месяцев до запуска PWA', '3 months for design · PWA launched in under 6 months'],
    screens: ['parcel-home', 'parcel-delivery'],
  },
}

function FeaturedCover({ project, language }: { project: Project; language: Language }) {
  const { title, result, screens } = featured[project.slug]
  const slug = project.slug === 'seetoo' ? 'seetoo-booking' : project.slug
  return <div className={`feature-cover feature-${project.slug}`}>
    <img className="cover-photo" src={artwork[`/src/assets/projects/${slug}.webp`]} alt="" loading="lazy" />
    <div className="feature-art" aria-hidden="true">
      {screens ? screens.map(screen => <span className="feature-phone" key={screen}>
        <img src={`${import.meta.env.BASE_URL}art/${screen}.png`} alt="" loading="lazy" />
      </span>) : <div className="feature-themes">
        {(language === 'ru' ? ['Пятёрочка', 'Перекрёсток', 'Чижик'] : ['Pyaterochka', 'Perekrestok', 'Chizhik']).map(name =>
          <span key={name}>{name}<b>{language === 'ru' ? 'Продолжить' : 'Continue'} →</b></span>)}
      </div>}
    </div>
    <div className="feature-caption">
      <h3>{localize(title, language)}</h3>
      <p>{localize(result, language)}</p>
    </div>
    <span className="feature-arrow"><Icon name="external" /></span>
  </div>
}

export function ProjectCover({ project, language }: { project: Project; language: Language }) {
  const name = localize(project.name, language)
  const source = artwork[`/src/assets/projects/${project.slug === 'seetoo' ? 'seetoo-booking' : project.slug}.webp`]

  return <div className={`cover cover--${project.brand}`}>
    {source && <img className="cover-photo" src={source} alt="" loading="lazy" decoding="async" />}
    <div className="cover-copy">
      <h3>{name}</h3>
      <p>{localize(project.summary ?? project.description, language)}</p>
    </div>
  </div>
}

export function Projects({ language, selection, setSelection, expanded, setExpanded, allPage = false }: {
  language: Language
  selection: Filter[]
  setSelection: (selection: Filter[]) => void
  expanded: boolean
  setExpanded: (expanded: boolean) => void
  allPage?: boolean
}) {
  const t = copy[language]
  const isUnfiltered = selection.length === 0
  const isSelected = (key: Filter) => selection.includes(key)
  const hasCategory = categories.some(isSelected)
  const hasAudience = audiences.some(isSelected)
  const hasPlatform = platforms.some(isSelected)
  const matching = orderedProjects.filter(project =>
    (!hasCategory || isSelected(project.category)) &&
    (!hasAudience || project.audiences?.some(isSelected)) &&
    (!hasPlatform || project.platforms?.some(isSelected)),
  )
  const showcase = isUnfiltered && !allPage
  const highlights = showcase ? matching.filter(project => featured[project.slug]) : []
  const visible = !showcase ? matching : expanded ? matching.filter(project => !featured[project.slug]) : []

  return <section className="section" id="projects" aria-labelledby="projects-heading">
    <div className="projects-heading">
      <h2 id="projects-heading" className="section-title">{t.selected}</h2>
      <p>{projects.length}</p>
      {!allPage && <a className="projects-all" href="#/projects">{t.chips.all}<Icon name="external" size={16} /></a>}
    </div>
    <div className="filters" role="group" aria-label={t.projectFilters}>
      {chipRows.map(row => <div key={row[0]} className="filter-row">
        {row.map(key => {
          const pressed = key === 'all' ? isUnfiltered : isSelected(key)

          return <button key={key} type="button" className="filter"
            aria-pressed={pressed} onClick={() => {
              if (key === 'all') setSelection([])
              else setSelection(pressed ? selection.filter(value => value !== key) : [...selection, key])
            }}>
            <img className="art-icon" src={`${import.meta.env.BASE_URL}art/filter-${key}-3d.png`}
              alt="" width="32" height="32" decoding="async" />
            <span>{t.chips[key]}</span>
          </button>
        })}
      </div>)}
    </div>
    <p className="sr-only" aria-live="polite">{t.projectCount} · {matching.length}</p>
    {matching.length === 0 && <p className="empty-projects">{t.emptyProjects}</p>}
    {showcase && <div className="project-grid feature-grid">
      {highlights.map(project => <article key={project.slug} className="project-card">
        <a href={`#/projects/${project.slug}`} className="project-link">
          <FeaturedCover project={project} language={language} />
        </a>
      </article>)}
    </div>}
    {visible.length > 0 && <div className="project-grid">
      {visible.map(project => <article key={project.slug} className="project-card">
        <a href={`#/projects/${project.slug}`} className="project-link"
          aria-label={`${localize(project.name, language)} · ${localize(project.title, language)}`}>
          <ProjectCover project={project} language={language} />

        </a>
      </article>)}
    </div>}
    {isUnfiltered && !allPage && <div className="more">
      <button className="button button--plain" aria-expanded={expanded} onClick={() => {
        if (expanded) document.getElementById('projects-heading')?.scrollIntoView()
        setExpanded(!expanded)
      }}>
        {expanded ? t.showLess : `${t.showAll} · ${projects.length}`} <Icon name="chevron" />
      </button>
    </div>}
  </section>
}
