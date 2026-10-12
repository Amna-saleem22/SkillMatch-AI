

// src/components/Footer.jsx
import { Link } from 'react-router-dom'
import { FileText, Mail } from 'lucide-react'
import './Footer.css'

/* Inline brand icons — lucide-react no longer ships brand logos. */
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width={17} height={17} fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.26 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.15 0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z"/>
  </svg>
)

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width={17} height={17} fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>
  </svg>
)

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Resume Builder', to: '/builder' },
      { label: 'Templates', to: '/templates' },
      { label: 'My Resumes', to: '/my-resumes' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'How it works', to: '/#how-it-works' },
      { label: 'FAQ', to: '/#faq' },
      { label: 'Features', to: '/#features' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', to: '/#faq' },
      { label: 'Terms', to: '/#faq' },
    ],
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__brand-link">
            <span className="footer__brand-mark" aria-hidden="true">
              <FileText size={18} />
            </span>
            <span>Resume<span>AI</span></span>
          </Link>
          <p className="footer__tagline">
            Build a professional, ATS-friendly resume in minutes — with AI assistance you
            review before it applies.
          </p>
          <div className="footer__social">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href="mailto:hello@example.com" aria-label="Email">
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div className="footer__columns">
          {COLUMNS.map((column) => (
            <div key={column.title} className="footer__column">
              <h3 className="footer__column-title">{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} ResumeAI. Built as a demo SaaS product.</p>
        <p>Your drafts stay in your browser. Nothing is uploaded without your action.</p>
      </div>
    </footer>
  )
}