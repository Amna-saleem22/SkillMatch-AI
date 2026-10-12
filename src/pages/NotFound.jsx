// src/pages/NotFound.jsx
import { Link } from 'react-router-dom'
import { Home, Compass } from 'lucide-react'
import './NotFound.css'

export default function NotFound() {
  return (
    <main className="notfound">
      <div className="container notfound__inner">
        <span className="notfound__code" aria-hidden="true">404</span>
        <h1 className="notfound__title">This page does not exist</h1>
        <p className="notfound__text">
          The link you followed may be broken, or the page may have been moved. Head back
          to the homepage or jump straight into the builder.
        </p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--primary">
            <Home size={16} /> Go to homepage
          </Link>
          <Link to="/builder" className="btn btn--outline">
            <Compass size={16} /> Open builder
          </Link>
        </div>
      </div>
    </main>
  )
}