// src/pages/MyResumes.jsx
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FileText, Plus, Copy, Trash2, Pencil, FolderOpen,
  Clock, AlertCircle,
} from 'lucide-react'
import ConfirmDialog from '../components/ConfirmDialog'
import { listResumes, deleteResume, duplicateResume } from '../services/resumeStorage'
import { TEMPLATES } from '../data/resumeDefaults'
import { computeCompleteness } from '../utils/resumeHelpers'
import './MyResumes.css'

function formatUpdated(ts) {
  if (!ts) return 'Never edited'
  const diff = Date.now() - ts
  const minutes = Math.round(diff / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} hr ago`
  const days = Math.round(hours / 24)
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`
  return new Date(ts).toLocaleDateString()
}

export default function MyResumes() {
  const navigate = useNavigate()
  const [resumes, setResumes] = useState([])
  const [pendingDelete, setPendingDelete] = useState(null)

  const refresh = useCallback(() => {
    setResumes(listResumes())
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const handleDuplicate = (id) => {
    duplicateResume(id)
    refresh()
  }

  const handleDelete = () => {
    if (!pendingDelete) return
    deleteResume(pendingDelete.id)
    setPendingDelete(null)
    refresh()
  }

  return (
    <main className="myresumes">
      <header className="myresumes__head">
        <div className="container myresumes__head-inner">
          <div>
            <p className="myresumes__eyebrow">
              <FolderOpen size={14} /> My Resumes
            </p>
            <h1 className="myresumes__title">Saved drafts</h1>
            <p className="myresumes__text">
              Everything you have saved to this browser. Open a draft to keep editing it,
              or duplicate one to tailor it for a specific role.
            </p>
          </div>

          <Link to="/builder" className="btn btn--primary">
            <Plus size={16} /> New resume
          </Link>
        </div>
      </header>

      <section className="container myresumes__body">
        {resumes.length === 0 ? (
          <div className="myresumes__empty">
            <span className="myresumes__empty-icon" aria-hidden="true">
              <FileText size={26} />
            </span>
            <h2>No saved resumes yet</h2>
            <p>
              Start a new resume in the builder and press <strong>Save Draft</strong> to
              see it listed here.
            </p>
            <Link to="/builder" className="btn btn--primary">
              <Plus size={16} /> Create your first resume
            </Link>
          </div>
        ) : (
          <ul className="myresumes__list">
            {resumes.map((resume) => {
              const completeness = computeCompleteness(resume)
              const template = TEMPLATES.find((t) => t.id === resume.template)
              const role = resume.personal?.jobTitle || 'No job title yet'

              return (
                <li key={resume.id} className="resume-row">
                  <div className="resume-row__preview" aria-hidden="true">
                    <span
                      className="resume-row__accent"
                      style={{ background: template?.accent || 'var(--color-accent)' }}
                    />
                    <div className="resume-row__lines">
                      <span className="resume-row__line resume-row__line--name" />
                      <span className="resume-row__line resume-row__line--sm" />
                      <span className="resume-row__line" />
                      <span className="resume-row__line resume-row__line--sm" />
                    </div>
                  </div>

                  <div className="resume-row__main">
                    <h3 className="resume-row__title">{resume.title}</h3>
                    <p className="resume-row__role">{role}</p>
                    <div className="resume-row__meta">
                      <span>
                        <Clock size={13} /> Updated {formatUpdated(resume.updatedAt)}
                      </span>
                      <span className="resume-row__separator" aria-hidden="true">·</span>
                      <span>{template?.name || 'Modern'} template</span>
                      <span className="resume-row__separator" aria-hidden="true">·</span>
                      <span>{completeness.percent}% complete</span>
                    </div>

                    {completeness.missing.length > 0 && (
                      <p className="resume-row__missing">
                        <AlertCircle size={13} /> Missing: {completeness.missing.slice(0, 3).join(', ')}
                        {completeness.missing.length > 3 ? '…' : ''}
                      </p>
                    )}
                  </div>

                  <div className="resume-row__actions">
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => navigate(`/builder/${resume.id}`)}
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => handleDuplicate(resume.id)}
                    >
                      <Copy size={14} /> Duplicate
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm resume-row__delete"
                      onClick={() => setPendingDelete(resume)}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete this resume?"
        message={
          pendingDelete
            ? `"${pendingDelete.title}" will be removed from this browser. This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </main>
  )
}