import { motion, useReducedMotion } from 'motion/react'
import { projects, type Filter, type Language, type Project } from '../content'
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
  const reducedMotion = useReducedMotion()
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
  const visible = isUnfiltered && !expanded && !allPage ? matching.slice(0, 6) : matching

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
    <div className="project-grid">
      {visible.map(project => <motion.article key={project.slug} className="project-card"
        initial={reducedMotion ? false : { opacity: 0, y: 7 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.22 }}>
        <a href={`#/projects/${project.slug}`} className="project-link"
          aria-label={`${localize(project.name, language)} · ${localize(project.title, language)}`}>
          <ProjectCover project={project} language={language} />

        </a>
      </motion.article>)}
    </div>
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
