// src/pages/Templates.jsx
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutTemplate, Sparkles } from 'lucide-react'
import TemplateCard from '../components/TemplateCard'
import ResumePreview from '../components/ResumePreview'
import { TEMPLATES } from '../data/resumeDefaults'
import { sampleResume } from '../data/sampleResume'
import { loadDraft, saveDraft } from '../services/resumeStorage'
import './Templates.css'

export default function Templates() {
  const navigate = useNavigate()

  const [selected, setSelected] = useState(() => {
    const draft = loadDraft()
    return draft?.template || 'modern'
  })

  // Preview each template with the current draft if one exists,
  // otherwise fall back to the sample document.
  const baseResume = useMemo(() => {
    const draft = loadDraft()
    return draft || sampleResume
  }, [])

  const handleSelect = (templateId) => {
    setSelected(templateId)
    const draft = loadDraft()
    if (draft) {
      // Update the working draft's template so the builder picks it up
      saveDraft({ ...draft, template: templateId })
    }
  }

  const handleUseTemplate = (templateId) => {
    handleSelect(templateId)
    navigate('/builder')
  }

  return (
    <main className="templates-page">
      <header className="templates-page__head">
        <div className="container">
          <p className="templates-page__eyebrow">
            <LayoutTemplate size={14} /> Templates
          </p>
          <h1 className="templates-page__title">Choose a layout for your resume</h1>
          <p className="templates-page__text">
            Every template uses the same clean, ATS-friendly structure. Pick the one that
            fits the role you are applying for — you can switch at any time without
            losing content.
          </p>
        </div>
      </header>

      <section className="container templates-page__grid">
        {TEMPLATES.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            selected={selected === template.id}
            onSelect={handleUseTemplate}
            preview={
              <ResumePreview
                resume={{ ...baseResume, template: template.id }}
              />
            }
          />
        ))}
      </section>

      <section className="container templates-page__cta">
        <div className="templates-page__cta-inner">
          <div>
            <h2 className="templates-page__cta-title">
              Ready to fill it in?
            </h2>
            <p className="templates-page__cta-text">
              Your selected template is saved to the current draft. Open the builder to
              start entering your details.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--primary btn--lg"
            onClick={() => navigate('/builder')}
          >
            <Sparkles size={17} /> Open builder
          </button>
        </div>
      </section>
    </main>
  )
}