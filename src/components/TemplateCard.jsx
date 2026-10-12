// src/components/TemplateCard.jsx
import { Check, Eye } from 'lucide-react'
import './TemplateCard.css'

export default function TemplateCard({ template, selected, onSelect, preview }) {
  return (
    <article className={`template-card${selected ? ' is-selected' : ''}`}>
      <div className="template-card__preview">
        {preview}
        {selected && (
          <span className="template-card__selected-badge">
            <Check size={13} /> Selected
          </span>
        )}
      </div>

      <div className="template-card__body">
        <header className="template-card__head">
          <h3 className="template-card__title">{template.name}</h3>
          <span
            className="template-card__swatch"
            style={{ background: template.accent }}
            aria-hidden="true"
          />
        </header>

        <p className="template-card__tagline">{template.tagline}</p>

        <button
          type="button"
          className={`btn ${selected ? 'btn--outline' : 'btn--primary'} btn--sm`}
          onClick={() => onSelect(template.id)}
        >
          {selected ? 'Currently selected' : (
            <>
              <Eye size={14} /> Use this template
            </>
          )}
        </button>
      </div>
    </article>
  )
}