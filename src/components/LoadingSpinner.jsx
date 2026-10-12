// src/components/LoadingSpinner.jsx
import { Loader2 } from 'lucide-react'
import './LoadingSpinner.css'

/**
 * Reusable loading indicator.
 *
 * Props:
 *  - size: 'sm' | 'md' | 'lg'  (default: 'md')
 *  - label: optional text below the spinner
 *  - inline: when true, renders inline (icon + label on one row)
 *  - className: extra class names
 */
export default function LoadingSpinner({
  size = 'md',
  label,
  inline = false,
  className = '',
}) {
  const iconSize = size === 'sm' ? 14 : size === 'lg' ? 26 : 18

  return (
    <div
      className={`loading-spinner loading-spinner--${size}${inline ? ' loading-spinner--inline' : ''} ${className}`.trim()}
      role="status"
      aria-live="polite"
    >
      <Loader2 size={iconSize} className="loading-spinner__icon spin" aria-hidden="true" />
      {label && <span className="loading-spinner__label">{label}</span>}
      <span className="visually-hidden">{label || 'Loading'}</span>
    </div>
  )
}