// src/pages/Home.jsx
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles, ShieldCheck, LayoutTemplate, Gauge, Download,
  Wand2, FileText, PencilLine, CheckCircle2, ChevronDown,
} from 'lucide-react'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCards'
import ResumePreview from '../components/ResumePreview'
import { TEMPLATES } from '../data/resumeDefaults'
import { sampleResume } from '../data/sampleResume'
import './Home.css'

const FEATURES = [
  {
    icon: Wand2,
    title: 'AI writing assistance',
    text: 'Generate summaries, sharpen bullet points, and surface the skills your target role actually asks for — with your approval before anything changes.',
  },
  {
    icon: ShieldCheck,
    title: 'ATS-friendly by default',
    text: 'Clean single-column reading order, standard section headings, and selectable text so applicant tracking systems parse every line correctly.',
  },
  {
    icon: LayoutTemplate,
    title: 'Four professional templates',
    text: 'Modern, Minimal, Corporate, and Creative layouts. Switch instantly and your content reflows without reformatting a single field.',
  },
  {
    icon: Gauge,
    title: 'Live completeness meter',
    text: 'See exactly which sections are missing or thin, so you always know the next highest-impact edit to make.',
  },
  {
    icon: Download,
    title: 'Pixel-accurate PDF export',
    text: 'Download a multi-page, print-ready PDF that matches the on-screen preview — with a filename based on your own name.',
  },
  {
    icon: FileText,
    title: 'Unlimited saved drafts',
    text: 'Keep a tailored version for every application. Duplicate, rename, reopen, and delete resumes stored right in your browser.',
  },
]

const STEPS = [
  {
    icon: PencilLine,
    title: 'Fill in your details',
    text: 'Work through guided sections for experience, education, skills, and projects. Add or remove entries as needed.',
  },
  {
    icon: Wand2,
    title: 'Let AI polish the wording',
    text: 'Generate a summary, rewrite weak bullets with action verbs, and check for missing sections — nothing is applied without your review.',
  },
  {
    icon: Download,
    title: 'Download and apply',
    text: 'Pick a template, confirm the preview, and export a clean ATS-friendly PDF ready to attach to your application.',
  },
]

const FAQS = [
  {
    q: 'Is the AI Resume Builder free to use?',
    a: 'The editor, live preview, templates, and PDF export all run entirely in your browser at no cost. AI features require you to connect an API endpoint, which you configure yourself.',
  },
  {
    q: 'Will my resume pass applicant tracking systems?',
    a: 'Every template uses a linear reading order, standard section headings, and real selectable text rather than images. The built-in ATS check flags the most common formatting and completeness problems before you export.',
  },
  {
    q: 'Where is my data stored?',
    a: 'Drafts are saved in your browser\u2019s localStorage on your own device. Nothing is uploaded anywhere unless you explicitly trigger an AI action against an endpoint you configured.',
  },
  {
    q: 'Can I keep multiple versions of my resume?',
    a: 'Yes. Save as many drafts as you like from the builder, then open, edit, duplicate, or delete them from the My Resumes page.',
  },
  {
    q: 'Does the AI invent experience I do not have?',
    a: 'No. Every AI prompt is constrained to rephrase and reorganise only the information you provided. Suggestions are shown for review, and you decide what to apply.',
  },
  {
    q: 'Can I edit the PDF after downloading it?',
    a: 'The export produces a print-ready PDF. To make changes, edit your resume in the builder and export again \u2014 that keeps the source of truth in one place.',
  },
]

export default function Home() {
  const [previewTemplate, setPreviewTemplate] = useState('modern')
  const [openFaq, setOpenFaq] = useState(0)

  const previewResume = useMemo(
    () => ({ ...sampleResume, template: previewTemplate }),
    [previewTemplate]
  )

  return (
    <main className="home">
      <Hero />

      <section className="home__section" id="features">
        <div className="container">
          <header className="section-head">
            <p className="section-head__eyebrow">Features</p>
            <h2 className="section-head__title">Everything you need to ship a strong resume</h2>
            <p className="section-head__text">
              A focused editing workflow, honest AI assistance, and an export that survives
              real hiring pipelines.
            </p>
          </header>

          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                text={feature.text}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="home__section home__section--muted" id="templates">
        <div className="container">
          <header className="section-head">
            <p className="section-head__eyebrow">Templates</p>
            <h2 className="section-head__title">Preview a layout before you commit</h2>
            <p className="section-head__text">
              Switch between templates to see how the same content is presented. Your data
              is never lost when you change your mind.
            </p>
          </header>

          <div className="template-showcase">
            <div className="template-showcase__controls">
              {TEMPLATES.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  className={`template-chip${previewTemplate === template.id ? ' is-active' : ''}`}
                  onClick={() => setPreviewTemplate(template.id)}
                  aria-pressed={previewTemplate === template.id}
                >
                  <span className="template-chip__dot" style={{ background: template.accent }} />
                  <span className="template-chip__label">{template.name}</span>
                </button>
              ))}

              <p className="template-showcase__note">
                {TEMPLATES.find((t) => t.id === previewTemplate)?.tagline}
              </p>

              <Link to="/templates" className="btn btn--ghost">
                Browse all templates
              </Link>
            </div>

            <div className="template-showcase__frame">
              <ResumePreview resume={previewResume} />
            </div>
          </div>
        </div>
      </section>

      <section className="home__section" id="how-it-works">
        <div className="container">
          <header className="section-head">
            <p className="section-head__eyebrow">How it works</p>
            <h2 className="section-head__title">Three steps from blank page to shortlist</h2>
          </header>

          <ol className="steps">
            {STEPS.map((step, index) => {
              const Icon = step.icon
              return (
                <li key={step.title} className="step">
                  <span className="step__index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="step__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3 className="step__title">{step.title}</h3>
                  <p className="step__text">{step.text}</p>
                </li>
              )
            })}
          </ol>

          <div className="home__inline-cta">
            <CheckCircle2 size={18} />
            <span>No account required. Your drafts stay in your browser.</span>
            <Link to="/builder" className="btn btn--primary btn--sm">
              Start building
            </Link>
          </div>
        </div>
      </section>

      <section className="home__section home__section--muted" id="faq">
        <div className="container container--narrow">
          <header className="section-head">
            <p className="section-head__eyebrow">FAQ</p>
            <h2 className="section-head__title">Questions, answered</h2>
          </header>

          <div className="faq">
            {FAQS.map((item, index) => {
              const isOpen = openFaq === index
              return (
                <div key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq__question"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={18} className="faq__chevron" />
                  </button>
                  {isOpen && <p className="faq__answer">{item.a}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="home__cta">
        <div className="container home__cta-inner">
          <div>
            <h2 className="home__cta-title">Build Your Professional Resume with AI</h2>
            <p className="home__cta-text">
              Start from a blank draft or import your last resume. You will have something
              worth sending in under fifteen minutes.
            </p>
          </div>
          <div className="home__cta-actions">
            <Link to="/builder" className="btn btn--primary btn--lg">
              <Sparkles size={18} /> Create My Resume
            </Link>
            <Link to="/templates" className="btn btn--outline btn--lg">
              View templates
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}