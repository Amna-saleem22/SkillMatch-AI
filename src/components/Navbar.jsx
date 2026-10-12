// src/components/Navbar.jsx
import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { FileText, Menu, X, Sparkles } from 'lucide-react'
import './Navbar.css'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/builder', label: 'Builder' },
  { to: '/templates', label: 'Templates' },
  { to: '/my-resumes', label: 'My Resumes' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={close}>
          <span className="navbar__brand-mark" aria-hidden="true">
            <FileText size={18} />
          </span>
          <span className="navbar__brand-text">
            Resume<span>AI</span>
          </span>
        </Link>

        <nav className={`navbar__nav${open ? ' is-open' : ''}`} aria-label="Main">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={close}
              className={({ isActive }) =>
                `navbar__link${isActive ? ' is-active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <Link to="/builder" className="btn btn--primary btn--sm" onClick={close}>
            <Sparkles size={15} /> Create Resume
          </Link>
          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}