import { portfolioFigmaUrl, professionalProfile, projects, type Language } from '../content'
import { copy } from '../i18n'
import { Icon } from './Icon'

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

export function About({ language }: { language: Language }) {
  const t = copy[language]
  const profile = t.profile

  return <section id="about" className="section about-section" aria-labelledby="about-title">
    <div className="about-heading">
      <img className="art-icon" src={`${import.meta.env.BASE_URL}art/nav-about-3d.png`} alt="" width="48" height="48" decoding="async" />
      <h2 className="section-title" id="about-title">{t.about}</h2>
    </div>
    <p className="about-lead">{profile.lead}</p>
    <p className="about-experience">{profile.experience}</p>
    <div className="about-reasons">
      {profile.highlights.map(({ title, text, icon }) => <article className="about-reason" key={title}>
        <img className="reason-icon" src={`${import.meta.env.BASE_URL}art/about-${icon}-3d.png`} alt="" width="52" height="52" loading="lazy" decoding="async" />
        <div><h3>{title}</h3><p>{text}</p></div>
      </article>)}
      {profile.sections.map(section => <article className="about-reason" key={section.title}>
        <img className="reason-icon" src={`${import.meta.env.BASE_URL}art/about-${section.icon}-3d.png`} alt="" width="52" height="52" loading="lazy" decoding="async" />
        <div>
          <h3>{section.title}</h3>
          {section.items.map(item => <p key={item}>{item}</p>)}
          {section.link && <a className="about-link" href={section.link} target="_blank" rel="noreferrer">
            {profile.articles} <Icon name="external" size={16} />
          </a>}
        </div>
      </article>)}
    </div>
    <div className="about-footer">
      <a className="button about-portfolio" href={portfolioFigmaUrl} target="_blank" rel="noreferrer">
        {profile.figma} <Icon name="external" size={16} />
      </a>
    </div>
  </section>
}
