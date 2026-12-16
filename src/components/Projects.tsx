import { HeadingText } from './HeadingText'
import { ArtIcon } from './ArtIcon'
import { projects, type Filter, type Language } from '../content'
import { copy, localize } from '../i18n'
import { ProjectCover } from './ProjectCover'
import { Icon } from './Icon'

const categories = ['systems', 'product', 'startups'] as const
const audiences = ['b2b', 'b2c'] as const
const platforms = ['mobile', 'desktop'] as const
const chips = ['all', ...categories, ...audiences, ...platforms] as const
const counts = new Map(chips.map(key => [key, projects.filter(project =>
  key === 'all' || project.category === key || project.audiences?.some(a => a === key) ||
  project.platforms?.some(p => p === key)
).length]))
const orderedProjects = [
  ...projects.filter(project => project.slug === 'x5'),
  ...projects.filter(project => project.slug !== 'x5' && project.category === 'product'),
  ...projects.filter(project => project.slug !== 'x5' && project.category !== 'product'),
]
const defaultFeatured = new Set(['x5', 'seetoo', 'magnit-restaurants', 'magnit-parcels'])

export function Projects({ language, selection, setSelection, allPage = false, lead = false }: {
  language: Language
  selection: Filter[]
  setSelection: (selection: Filter[]) => void
  allPage?: boolean
  lead?: boolean
}) {
  const featured = lead ? new Set(['x5', 'seetoo', 'magnit-restaurants', 'magnit-checkout']) : defaultFeatured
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
  const highlights = showcase ? matching.filter(project => featured.has(project.slug)) : []
  const visible = showcase ? [] : matching

  return <section className="section" id="projects" aria-labelledby="projects-heading">
    <div className="projects-heading">
      <h2 id="projects-heading" className="section-title">
        {allPage ? <HeadingText text={t.selected} accentStart={1}/> : <a className="projects-all" href="#/projects" onClick={() => setSelection([])}
          aria-label={`${t.selected} — ${t.showAll} (${projects.length})`} title={t.showAll}>
          <HeadingText text={t.selected} accentStart={1}/><span className="projects-arrow"><Icon name="forward" size={18} /></span>
        </a>}
      </h2>
      {allPage && <p>{projects.length}</p>}
    </div>
    <div className="filters" role="group" aria-label={t.projectFilters}>
      <div className="filter-track">
        <div className="filter-row">
        {chips.map(key => {
          const pressed = key === 'all' ? isUnfiltered : isSelected(key)

          return <button key={key} type="button" className="filter"
            aria-pressed={pressed} onClick={() => {
              if (key === 'all') setSelection([])
              else setSelection(pressed ? selection.filter(value => value !== key) : [...selection, key])
            }}>
            <ArtIcon name={key} />
            <span>{t.chips[key]}</span><span className="filter-count">{counts.get(key)}</span>
          </button>
        })}
        </div>
      </div>
    </div>
    <p className="sr-only" aria-live="polite">{t.projectCount} · {matching.length}</p>
    {matching.length === 0 && <p className="empty-projects">{t.emptyProjects}</p>}
    {showcase && <div className={lead ? "project-grid feature-grid lead-grid" : "project-grid feature-grid"}>
      {highlights.map(project => <article key={project.slug} className="project-card">
        <a href={`#/projects/${project.slug}`} className="project-link">
          <ProjectCover highlight project={project} language={language} />
        </a>
      </article>)}
    </div>}
    {showcase && <a className="projects-more" href="#/projects" onClick={() => setSelection([])}>
      {language === 'ru' ? 'Смотреть остальные проекты' : 'View more projects'}
    </a>}
    {visible.length > 0 && <div key={lead ? selection.join("-") : "list"} className={lead ? "project-grid lead-list" : "project-grid"}>
      {visible.map(project => <article key={project.slug} className="project-card">
        <a href={`#/projects/${project.slug}`} className="project-link"
          aria-label={`${localize(project.name, language)} · ${localize(project.title, language)}`}>
          <ProjectCover project={project} language={language} />

        </a>
      </article>)}
    </div>}
  </section>
}
