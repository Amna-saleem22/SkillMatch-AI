// src/components/ConfirmDialog.jsx
import { useEffect } from 'react'
import { AlertTriangle, X } from 'lucide-react'
import './ConfirmDialog.css'

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'default',
  onConfirm,
  onCancel,
}) {
  // Close on Escape while the dialog is open
  useEffect(() => {
    if (!open) return undefined

    const handleKey = (event) => {
      if (event.key === 'Escape') onCancel?.()
    }

    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onCancel])

  if (!open) return null

  return (
    <div
      className="confirm-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel?.()
      }}
    >
      <div className="confirm-dialog">
        <header className="confirm-dialog__head">
          <span
            className={`confirm-dialog__icon confirm-dialog__icon--${variant}`}
            aria-hidden="true"
          >
            <AlertTriangle size={18} />
          </span>
          <h2 id="confirm-title" className="confirm-dialog__title">{title}</h2>
          <button
            type="button"
            className="confirm-dialog__close"
            onClick={onCancel}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </header>

        {message && <p className="confirm-dialog__message">{message}</p>}

        <footer className="confirm-dialog__actions">
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button
            type="button"
            className={`btn ${variant === 'danger' ? 'btn--danger' : 'btn--primary'}`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </footer>
      </div>
    </div>
  )
}