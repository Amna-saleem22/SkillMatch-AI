// src/components/Hero.jsx
import { Link } from 'react-router-dom'
import { Sparkles, PlayCircle, ShieldCheck, Zap, FileCheck2 } from 'lucide-react'
import './Hero.css'

const TRUST = [
  { icon: ShieldCheck, label: 'ATS-friendly layouts' },
  { icon: Zap, label: 'Live preview as you type' },
  { icon: FileCheck2, label: 'Print-ready PDF export' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero__badge">
            <Sparkles size={14} /> AI-assisted writing, reviewed by you
          </span>

          <h1 className="hero__title">Build Your Professional Resume with AI</h1>

          <p className="hero__text">
            A guided resume editor for people who would rather not think about resume
            formatting. Fill in your experience, let AI tighten the wording, and export a
            clean, ATS-friendly PDF in minutes.
          </p>

          <div className="hero__actions">
            <Link to="/builder" className="btn btn--primary btn--lg">
              <Sparkles size={18} /> Create My Resume
            </Link>
            <a href="#how-it-works" className="btn btn--ghost btn--lg">
              <PlayCircle size={18} /> See how it works
            </a>
          </div>

          <ul className="hero__trust">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={16} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__card hero__card--back" />
          <div className="hero__card hero__card--front">
            <div className="hero__doc-head">
              <span className="hero__doc-name" />
              <span className="hero__doc-role" />
            </div>
            <div className="hero__doc-body">
              <div className="hero__doc-col">
                <span className="hero__line hero__line--90" />
                <span className="hero__line hero__line--75" />
                <span className="hero__line hero__line--85" />
                <span className="hero__line hero__line--60" />
              </div>
              <div className="hero__doc-col">
                <span className="hero__line hero__line--80" />
                <span className="hero__line hero__line--95" />
                <span className="hero__line hero__line--70" />
                <span className="hero__line hero__line--88" />
              </div>
            </div>
            <div className="hero__ai-pill">
              <Sparkles size={13} /> Summary generated
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}