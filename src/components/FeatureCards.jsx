// src/components/FeatureCard.jsx
import './FeatureCard.css'

export default function FeatureCard({ icon: Icon, title, text }) {
  return (
    <article className="feature-card">
      <span className="feature-card__icon" aria-hidden="true">
        {Icon ? <Icon size={20} /> : null}
      </span>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__text">{text}</p>
    </article>
  )
}