// src/templates/CreativeTemplate.jsx
import { toBullets, formatRange, normalizeUrl, displayUrl } from '../utils/resumeHelpers'
import './templates.css'

export default function CreativeTemplate({ resume }) {
  const { personal, summary, experience, education, skills, projects,
    certifications, languages, awards, volunteer } = resume

  return (
    <article className="tpl tpl--creative">
      <aside className="tpl-sidebar">
        <div className="tpl-sidebar__block">
          <h2 className="tpl-sidebar__title">Contact</h2>
          <ul className="tpl-sidebar__list">
            {personal.email && (
              <li><a href={`mailto:${personal.email}`}>{personal.email}</a></li>
            )}
            {personal.phone && <li>{personal.phone}</li>}
            {personal.location && <li>{personal.location}</li>}
            {personal.website && (
              <li>
                <a href={normalizeUrl(personal.website)} target="_blank" rel="noreferrer">
                  {displayUrl(personal.website)}
                </a>
              </li>
            )}
            {personal.linkedin && (
              <li>
                <a href={normalizeUrl(personal.linkedin)} target="_blank" rel="noreferrer">
                  {displayUrl(personal.linkedin)}
                </a>
              </li>
            )}
            {personal.github && (
              <li>
                <a href={normalizeUrl(personal.github)} target="_blank" rel="noreferrer">
                  {displayUrl(personal.github)}
                </a>
              </li>
            )}
          </ul>
        </div>

        {skills.technical.length > 0 && (
          <div className="tpl-sidebar__block">
            <h2 className="tpl-sidebar__title">Skills</h2>
            <ul className="tpl-chips">
              {skills.technical.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        )}

        {skills.soft.length > 0 && (
          <div className="tpl-sidebar__block">
            <h2 className="tpl-sidebar__title">Strengths</h2>
            <ul className="tpl-sidebar__list">
              {skills.soft.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        )}

        {languages.length > 0 && (
          <div className="tpl-sidebar__block">
            <h2 className="tpl-sidebar__title">Languages</h2>
            <ul className="tpl-sidebar__list">
              {languages.map((lang) => (
                <li key={lang.id}>{lang.name} — {lang.level}</li>
              ))}
            </ul>
          </div>
        )}

        {certifications.length > 0 && (
          <div className="tpl-sidebar__block">
            <h2 className="tpl-sidebar__title">Certifications</h2>
            <ul className="tpl-sidebar__list">
              {certifications.map((item) => (
                <li key={item.id}>
                  {item.name}
                  {item.issuer ? <span className="tpl-sidebar__meta">{item.issuer}</span> : null}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      <div className="tpl-main">
        <header className="tpl-header">
          <h1 className="tpl-name">{personal.fullName || 'Your Name'}</h1>
          {personal.jobTitle && <p className="tpl-role">{personal.jobTitle}</p>}
        </header>

        {summary.trim() && (
          <section className="tpl-section tpl-block">
            <h2 className="tpl-section__title">Profile</h2>
            <p className="tpl-paragraph">{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="tpl-section tpl-block">
            <h2 className="tpl-section__title">Experience</h2>
            {experience.map((item) => (
              <div className="tpl-entry" key={item.id}>
                <div className="tpl-entry__head">
                  <span className="tpl-entry__title">{item.role || 'Role'}</span>
                  <span className="tpl-entry__meta">
                    {formatRange(item.startDate, item.endDate, item.current)}
                  </span>
                </div>
                <p className="tpl-entry__sub">
                  {[item.company, item.location].filter(Boolean).join(' · ')}
                </p>
                {toBullets(item.description).length > 0 && (
                  <ul className="tpl-bullets">
                    {toBullets(item.description).map((line, index) => (
                      <li key={index}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section className="tpl-section tpl-block">
            <h2 className="tpl-section__title">Projects</h2>
            {projects.map((item) => (
              <div className="tpl-entry" key={item.id}>
                <div className="tpl-entry__head">
                  <span className="tpl-entry__title">{item.name || 'Project'}</span>
                  {item.link && (
                    <span className="tpl-entry__meta">
                      <a className="tpl-link" href={normalizeUrl(item.link)} target="_blank" rel="noreferrer">
                        {displayUrl(item.link)}
                      </a>
                    </span>
                  )}
                </div>
                {item.tech && <p className="tpl-entry__sub">{item.tech}</p>}
                {toBullets(item.description).length > 0 && (
                  <ul className="tpl-bullets">
                    {toBullets(item.description).map((line, index) => (
                      <li key={index}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section className="tpl-section tpl-block">
            <h2 className="tpl-section__title">Education</h2>
            {education.map((item) => (
              <div className="tpl-entry" key={item.id}>
                <div className="tpl-entry__head">
                  <span className="tpl-entry__title">
                    {[item.degree, item.field].filter(Boolean).join(' in ') || 'Degree'}
                  </span>
                  <span className="tpl-entry__meta">
                    {formatRange(item.startDate, item.endDate)}
                  </span>
                </div>
                <p className="tpl-entry__sub">
                  {[item.school, item.grade].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </section>
        )}

        {(awards.length > 0 || volunteer.length > 0) && (
          <section className="tpl-section tpl-block">
            <h2 className="tpl-section__title">Achievements</h2>
            {awards.map((item) => (
              <div className="tpl-entry" key={item.id}>
                <div className="tpl-entry__head">
                  <span className="tpl-entry__title">{item.title || 'Award'}</span>
                  <span className="tpl-entry__meta">{item.date || ''}</span>
                </div>
                <p className="tpl-entry__sub">
                  {[item.issuer, item.description].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
            {volunteer.map((item) => (
              <div className="tpl-entry" key={item.id}>
                <div className="tpl-entry__head">
                  <span className="tpl-entry__title">{item.role || 'Volunteer'}</span>
                  <span className="tpl-entry__meta">
                    {formatRange(item.startDate, item.endDate)}
                  </span>
                </div>
                <p className="tpl-entry__sub">{item.org}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    </article>
  )
}