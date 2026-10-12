// src/components/form/FormKit.jsx
import { useEffect, useRef, useState } from 'react'
import {
  ChevronDown, Plus, Trash2, ArrowUp, ArrowDown, AlertCircle,
} from 'lucide-react'
import './FormKit.css'

/* ------------------------------------------------------------------ */
/* Field primitives                                                    */
/* ------------------------------------------------------------------ */

export function Field({ label, htmlFor, required, hint, error, children }) {
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      {label && (
        <label className="field__label" htmlFor={htmlFor}>
          {label}
          {required && <span className="field__required" aria-hidden="true">*</span>}
        </label>
      )}
      {children}
      {error && (
        <p className="field__message field__message--error" role="alert">
          <AlertCircle size={13} /> {error}
        </p>
      )}
      {!error && hint && <p className="field__message">{hint}</p>}
    </div>
  )
}

export function TextInput({
  label, value = '', onChange, type = 'text', placeholder, hint,
  error, required, disabled, autoComplete, className = '',
}) {
  const id = `f-${label?.replace(/\W+/g, '-').toLowerCase()}-${Math.random().toString(36).slice(2, 6)}`

  return (
    <Field label={label} htmlFor={id} required={required} hint={hint} error={error}>
      <input
        id={id}
        className={`field__input ${className}`.trim()}
        type={type}
        value={value ?? ''}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  )
}

export function TextArea({
  label, value = '', onChange, rows = 4, placeholder, hint, error,
  required, maxLength, showCount, className = '',
}) {
  const id = `ta-${label?.replace(/\W+/g, '-').toLowerCase()}-${Math.random().toString(36).slice(2, 6)}`

  return (
    <Field label={label} htmlFor={id} required={required} hint={hint} error={error}>
      <textarea
        id={id}
        className={`field__input field__input--area ${className}`.trim()}
        rows={rows}
        value={value ?? ''}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
      />
      {showCount && maxLength && (
        <span className="field__count">{(value || '').length} / {maxLength}</span>
      )}
    </Field>
  )
}

/**
 * Comma-separated list input that keeps raw text locally so typing stays
 * natural while the parent stores a clean array.
 */
export function TagField({ label, value = [], onChange, placeholder, hint, error }) {
  const [text, setText] = useState(() => value.join(', '))
  const lastCommitted = useRef(value.join(', '))

  useEffect(() => {
    const joined = value.join(', ')
    if (joined !== lastCommitted.current) {
      lastCommitted.current = joined
      setText(joined)
    }
  }, [value])

  const handleChange = (event) => {
    const raw = event.target.value
    setText(raw)
    const parsed = raw.split(',').map((part) => part.trim()).filter(Boolean)
    lastCommitted.current = parsed.join(', ')
    onChange(parsed)
  }

  const id = `tags-${label?.replace(/\W+/g, '-').toLowerCase()}`

  return (
    <Field label={label} htmlFor={id} hint={hint} error={error}>
      <input
        id={id}
        className="field__input"
        value={text}
        placeholder={placeholder}
        onChange={handleChange}
      />
    </Field>
  )
}

/* ------------------------------------------------------------------ */
/* Accordion section                                                   */
/* ------------------------------------------------------------------ */

export function FormSection({
  id, title, description, icon: Icon, open, onToggle, badge, children,
}) {
  return (
    <section className={`form-section${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="form-section__head"
        onClick={() => onToggle(id)}
        aria-expanded={open}
        aria-controls={`section-${id}`}
      >
        <span className="form-section__icon" aria-hidden="true">
          {Icon ? <Icon size={17} /> : null}
        </span>
        <span className="form-section__text">
          <span className="form-section__title">{title}</span>
          {description && <span className="form-section__desc">{description}</span>}
        </span>
        {badge ? <span className="form-section__badge">{badge}</span> : null}
        <ChevronDown size={18} className="form-section__chevron" />
      </button>

      {open && (
        <div className="form-section__body" id={`section-${id}`}>
          {children}
        </div>
      )}
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Repeatable list                                                     */
/* ------------------------------------------------------------------ */

export function RepeatableSection({
  items = [], renderItem, onAdd, onRemove, onMove,
  addLabel = 'Add entry', emptyText = 'Nothing added yet.',
}) {
  return (
    <div className="repeatable">
      {items.length === 0 && <p className="repeatable__empty">{emptyText}</p>}

      <ul className="repeatable__list">
        {items.map((item, index) => (
          <li key={item.id} className="repeatable__item">
            <div className="repeatable__item-head">
              <span className="repeatable__index">Entry {index + 1}</span>
              <div className="repeatable__actions">
                <button
                  type="button"
                  onClick={() => onMove(item.id, -1)}
                  disabled={index === 0}
                  aria-label="Move entry up"
                >
                  <ArrowUp size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => onMove(item.id, 1)}
                  disabled={index === items.length - 1}
                  aria-label="Move entry down"
                >
                  <ArrowDown size={15} />
                </button>
                <button
                  type="button"
                  className="is-danger"
                  onClick={() => onRemove(item.id)}
                  aria-label="Remove entry"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
            <div className="repeatable__body">{renderItem(item)}</div>
          </li>
        ))}
      </ul>

      <button type="button" className="btn btn--ghost btn--sm repeatable__add" onClick={onAdd}>
        <Plus size={15} /> {addLabel}
      </button>
    </div>
  )
}