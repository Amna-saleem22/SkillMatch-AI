// src/templates/MinimalTemplate.jsx
import { toBullets, formatRange, normalizeUrl, displayUrl } from '../utils/resumeHelpers'
import './templates.css'

export default function MinimalTemplate({ resume }) {
  const { personal, summary, experience, education, skills, projects,
    certifications, languages, awards, volunteer } = resume

  const contactLine = [
    personal.email,
    personal.phone,
    personal.location,
    personal.website && displayUrl(personal.website),
    personal.linkedin && displayUrl(personal.linkedin),
    personal.github && displayUrl(personal.github),
  ].filter(Boolean)

  return (
    <article className="tpl tpl--minimal">
      <header className="tpl-header">
        <h1 className="tpl-name">{personal.fullName || 'Your Name'}</h1>
        {personal.jobTitle && <p className="tpl-role">{personal.jobTitle}</p>}
        {contactLine.length > 0 && (
          <p className="tpl-paragraph tpl-contact-line">{contactLine.join('  ·  ')}</p>
        )}
      </header>

      {summary.trim() && (
        <section className="tpl-section tpl-block">
          <p className="tpl-paragraph">{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="tpl-section tpl-block">
          <h2 className="tpl-section__title">Experience</h2>
          {experience.map((item) => (
            <div className="tpl-entry" key={item.id}>
              <div className="tpl-entry__head">
                <span className="tpl-entry__title">
                  {item.role || 'Role'}
                  {item.company ? `, ${item.company}` : ''}
                </span>
                <span className="tpl-entry__meta">
                  {formatRange(item.startDate, item.endDate, item.current)}
                </span>
              </div>
              {item.location && <p className="tpl-entry__sub">{item.location}</p>}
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
                  {[item.degree, item.field].filter(Boolean).join(', ') || 'Degree'}
                </span>
                <span className="tpl-entry__meta">
                  {formatRange(item.startDate, item.endDate)}
                </span>
              </div>
              <p className="tpl-entry__sub">
                {[item.school, item.location, item.grade].filter(Boolean).join(' · ')}
              </p>
            </div>
          ))}
        </section>
      )}

      {skills.technical.length > 0 && (
        <section className="tpl-section tpl-block">
          <h2 className="tpl-section__title">Skills</h2>
          <p className="tpl-paragraph">{skills.technical.join(' · ')}</p>
          {skills.soft.length > 0 && (
            <p className="tpl-paragraph">{skills.soft.join(' · ')}</p>
          )}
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
              {item.description && <p className="tpl-paragraph">{item.description}</p>}
            </div>
          ))}
        </section>
      )}

      {certifications.length > 0 && (
        <section className="tpl-section tpl-block">
          <h2 className="tpl-section__title">Certifications</h2>
          {certifications.map((item) => (
            <p className="tpl-paragraph" key={item.id}>
              {[item.name, item.issuer, item.date].filter(Boolean).join(' · ')}
            </p>
          ))}
        </section>
      )}

      {(awards.length > 0 || volunteer.length > 0 || languages.length > 0) && (
        <section className="tpl-section tpl-block">
          <h2 className="tpl-section__title">Additional</h2>
          {awards.map((item) => (
            <p className="tpl-paragraph" key={item.id}>
              {[item.title, item.issuer, item.date].filter(Boolean).join(' · ')}
            </p>
          ))}
          {volunteer.map((item) => (
            <p className="tpl-paragraph" key={item.id}>
              {[item.role, item.org, formatRange(item.startDate, item.endDate)]
                .filter(Boolean)
                .join(' · ')}
            </p>
          ))}
          {languages.length > 0 && (
            <p className="tpl-paragraph">
              {languages.map((lang) => `${lang.name} (${lang.level})`).join(' · ')}
            </p>
          )}
        </section>
      )}
    </article>
  )
}