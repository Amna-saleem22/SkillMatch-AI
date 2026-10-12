// src/templates/ModernTemplate.jsx
import { toBullets, formatRange, normalizeUrl, displayUrl } from '../utils/resumeHelpers'
import './templates.css'

export default function ModernTemplate({ resume }) {
  const { personal, summary, experience, education, skills, projects,
    certifications, languages, awards, volunteer } = resume

  const contact = [
    personal.email,
    personal.phone,
    personal.location,
    personal.website && displayUrl(personal.website),
    personal.linkedin && displayUrl(personal.linkedin),
    personal.github && displayUrl(personal.github),
  ].filter(Boolean)

  return (
    <article className="tpl tpl--modern">
      <header className="tpl-header tpl-header--modern">
        <div className="tpl-header__bar" />
        <div className="tpl-header__body">
          <h1 className="tpl-name">{personal.fullName || 'Your Name'}</h1>
          {personal.jobTitle && <p className="tpl-role">{personal.jobTitle}</p>}
          {contact.length > 0 && (
            <ul className="tpl-contact">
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
          )}
        </div>
      </header>

      {summary.trim() && (
        <section className="tpl-section tpl-block">
          <h2 className="tpl-section__title">Professional Summary</h2>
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
                {[item.school, item.location, item.grade].filter(Boolean).join(' · ')}
              </p>
            </div>
          ))}
        </section>
      )}

      {(skills.technical.length > 0 || skills.soft.length > 0) && (
        <section className="tpl-section tpl-block">
          <h2 className="tpl-section__title">Skills</h2>
          {skills.technical.length > 0 && (
            <p className="tpl-inline-list">
              <strong>Technical: </strong>{skills.technical.join(', ')}
            </p>
          )}
          {skills.soft.length > 0 && (
            <p className="tpl-inline-list">
              <strong>Soft skills: </strong>{skills.soft.join(', ')}
            </p>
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

      {certifications.length > 0 && (
        <section className="tpl-section tpl-block">
          <h2 className="tpl-section__title">Certifications</h2>
          {certifications.map((item) => (
            <div className="tpl-entry" key={item.id}>
              <div className="tpl-entry__head">
                <span className="tpl-entry__title">{item.name || 'Certification'}</span>
                <span className="tpl-entry__meta">{item.date || ''}</span>
              </div>
              {item.issuer && <p className="tpl-entry__sub">{item.issuer}</p>}
            </div>
          ))}
        </section>
      )}

      {(awards.length > 0 || volunteer.length > 0 || languages.length > 0) && (
        <section className="tpl-section tpl-block">
          <h2 className="tpl-section__title">Additional</h2>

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
              {item.description && <p className="tpl-paragraph">{item.description}</p>}
            </div>
          ))}

          {languages.length > 0 && (
            <p className="tpl-inline-list">
              <strong>Languages: </strong>
              {languages.map((lang) => `${lang.name} (${lang.level})`).join(', ')}
            </p>
          )}
        </section>
      )}
    </article>
  )
}