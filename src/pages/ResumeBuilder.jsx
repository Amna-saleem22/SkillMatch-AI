// src/pages/ResumeBuilder.jsx
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, Download, Save, Loader2, CheckCircle2, AlertCircle,
  Eye, PencilLine, RotateCcw, Sparkles,
} from 'lucide-react'
import useResume from '../hooks/useResume'
import ResumeForm from '../components/ResumeForm'
import ResumePreview from '../components/ResumePreview'
import AIAssistPanel from '../components/AIAssistPanel'
import ConfirmDialog from '../components/ConfirmDialog'
import LoadingSpinner from '../components/LoadingSpinner'
import { TEMPLATES } from '../data/resumeDefaults'
import { validateResume, hasErrors, firstErrorMessage } from '../utils/validation'
import { fileNameFromName, dedupe } from '../utils/resumeHelpers'
import { downloadResumePdf } from '../services/pdfService'
import './ResumeBuilder.css'

export default function ResumeBuilder() {
  const { resumeId } = useParams()
  const navigate = useNavigate()

  const {
    resume, setResume, status, completeness,
    updatePersonal, updateField, addItem, updateItem, removeItem, moveItem,
    setTemplate, setSkills, patchResume, persist, reset, load,
  } = useResume(resumeId)

  const [errors, setErrors] = useState({ personal: {}, sections: {} })
  const [notice, setNotice] = useState(null)
  const [mobileView, setMobileView] = useState('form')
  const [aiOpen, setAiOpen] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [sheetEl, setSheetEl] = useState(null)

  // Reload when navigating between saved resumes
  useEffect(() => {
    if (resumeId) load(resumeId)
  }, [resumeId, load])

  // Clear notices after a few seconds
  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(null), 4000)
    return () => clearTimeout(timer)
  }, [notice])

  const refreshErrors = useCallback(() => {
    const next = validateResume(resume)
    setErrors(next)
    return next
  }, [resume])

  const handleSaveDraft = useCallback(() => {
    const next = refreshErrors()
    const record = persist()
    const incomplete = hasErrors(next)

    setNotice({
      type: incomplete ? 'warning' : 'success',
      message: incomplete
        ? `Saved "${record.title}". Some sections still need attention.`
        : `Saved "${record.title}" to My Resumes.`,
    })
  }, [persist, refreshErrors])

  const handleDownload = useCallback(async () => {
    const next = refreshErrors()
    if (hasErrors(next)) {
      setNotice({ type: 'error', message: firstErrorMessage(next) })
      setMobileView('form')
      return
    }
    if (!sheetEl) {
      setNotice({ type: 'error', message: 'Preview is still rendering. Try again in a moment.' })
      return
    }

    setExporting(true)
    try {
      await downloadResumePdf(sheetEl, fileNameFromName(resume.personal.fullName))
      persist()
      setNotice({ type: 'success', message: 'PDF downloaded.' })
    } catch (error) {
      setNotice({ type: 'error', message: error.message || 'PDF export failed. Please try again.' })
    } finally {
      setExporting(false)
    }
  }, [persist, refreshErrors, resume.personal.fullName, sheetEl])

  const handleReset = useCallback(() => {
    reset()
    setErrors({ personal: {}, sections: {} })
    setConfirmReset(false)
    setNotice({ type: 'success', message: 'Started a new blank resume.' })
    if (resumeId) navigate('/builder', { replace: true })
  }, [navigate, reset, resumeId])

  /* ---- AI apply handlers (user-approved changes only) ---- */

  const applySummary = useCallback((summary) => {
    updateField('summary', summary)
    setNotice({ type: 'success', message: 'Summary applied. Review it in the form.' })
  }, [updateField])

  const applyExperienceDescription = useCallback((entryId, description) => {
    updateItem('experience', entryId, 'description', description)
    setNotice({ type: 'success', message: 'Experience description updated.' })
  }, [updateItem])

  const applySkills = useCallback(({ technical = [], soft = [] }) => {
    setResume((prev) => ({
      ...prev,
      skills: {
        technical: dedupe([...prev.skills.technical, ...technical]),
        soft: dedupe([...prev.skills.soft, ...soft]),
      },
    }))
    setNotice({ type: 'success', message: 'Suggested skills added. Remove any that do not apply.' })
  }, [setResume])

  const errorCount = useMemo(() => {
    const personal = Object.keys(errors.personal || {}).length
    const sections = Object.values(errors.sections || {})
      .reduce((total, section) => total + Object.keys(section || {}).length, 0)
    return personal + sections
  }, [errors])

  return (
    <div className="builder">
      <header className="builder__bar">
        <div className="builder__bar-left">
          <Link to="/my-resumes" className="builder__back" aria-label="Back to my resumes">
            <ArrowLeft size={18} />
          </Link>

          <input
            className="builder__title"
            value={resume.title}
            onChange={(event) => updateField('title', event.target.value)}
            aria-label="Resume name"
            placeholder="Untitled Resume"
          />

          <span className={`builder__status builder__status--${status.state}`}>
            {status.state === 'saving' && 'Saving…'}
            {status.state === 'saved' && 'Draft saved'}
            {status.state === 'error' && 'Draft not saved'}
            {status.state === 'idle' && 'Autosave on'}
          </span>
        </div>

        <div className="builder__bar-right">
          <label className="builder__select">
            <span className="visually-hidden">Template</span>
            <select
              value={resume.template}
              onChange={(event) => setTemplate(event.target.value)}
            >
              {TEMPLATES.map((template) => (
                <option key={template.id} value={template.id}>{template.name}</option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw size={15} /> New
          </button>

          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={handleSaveDraft}
          >
            <Save size={15} /> Save Draft
          </button>

          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={handleDownload}
            disabled={exporting}
          >
            {exporting ? <Loader2 size={15} className="spin" /> : <Download size={15} />}
            {exporting ? 'Exporting…' : 'Download PDF'}
          </button>
        </div>
      </header>

      {notice && (
        <div className={`builder__notice builder__notice--${notice.type}`} role="status">
          {notice.type === 'error' || notice.type === 'warning'
            ? <AlertCircle size={16} />
            : <CheckCircle2 size={16} />}
          <span>{notice.message}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss">×</button>
        </div>
      )}

      <div className="builder__viewswitch" role="tablist" aria-label="Builder view">
        <button
          type="button"
          role="tab"
          aria-selected={mobileView === 'form'}
          className={mobileView === 'form' ? 'is-active' : ''}
          onClick={() => setMobileView('form')}
        >
          <PencilLine size={15} /> Edit
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileView === 'preview'}
          className={mobileView === 'preview' ? 'is-active' : ''}
          onClick={() => setMobileView('preview')}
        >
          <Eye size={15} /> Preview
        </button>
      </div>

      <div className={`builder__body builder__body--${mobileView}`}>
        <section className="builder__pane builder__pane--form" aria-label="Resume editor">
          <div className="builder__progress">
            <div className="builder__progress-head">
              <span>Resume completeness</span>
              <strong>{completeness.percent}%</strong>
            </div>
            <div className="builder__progress-track">
              <div
                className="builder__progress-fill"
                style={{ width: `${completeness.percent}%` }}
              />
            </div>
            {completeness.missing.length > 0 && (
              <p className="builder__progress-hint">
                Still missing: {completeness.missing.join(', ')}
              </p>
            )}
          </div>

          <button
            type="button"
            className={`builder__ai-toggle${aiOpen ? ' is-open' : ''}`}
            onClick={() => setAiOpen((open) => !open)}
          >
            <Sparkles size={16} />
            <span>AI writing assistance</span>
            <span className="builder__ai-toggle-state">{aiOpen ? 'Hide' : 'Open'}</span>
          </button>

          {aiOpen && (
            <AIAssistPanel
              resume={resume}
              onApplySummary={applySummary}
              onApplyExperience={applyExperienceDescription}
              onApplySkills={applySkills}
            />
          )}

          <ResumeForm
            resume={resume}
            errors={errors}
            actions={{
              updatePersonal, updateField, addItem, updateItem, removeItem, moveItem,
              setSkills, patchResume,
            }}
          />

          {errorCount > 0 && (
            <div className="builder__error-summary">
              <AlertCircle size={16} />
              <span>
                {errorCount} field{errorCount === 1 ? '' : 's'} need attention before export.
              </span>
            </div>
          )}
        </section>

        <section className="builder__pane builder__pane--preview" aria-label="Resume preview">
          <div className="builder__preview-head">
            <h2>Live preview</h2>
            <span className="builder__preview-template">
              {TEMPLATES.find((t) => t.id === resume.template)?.name} template
            </span>
          </div>
          <div className="builder__preview-scroll">
            <ResumePreview resume={resume} sheetRef={setSheetEl} />
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Start a new resume?"
        message="Your current draft will be cleared from the editor. Anything already saved to My Resumes stays untouched."
        confirmLabel="Start new"
        onConfirm={handleReset}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  )
}