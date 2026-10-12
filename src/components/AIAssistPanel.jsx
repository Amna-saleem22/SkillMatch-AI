// src/components/AIAssistPanel.jsx
import { useState } from 'react'
import {
  Sparkles, Loader2, AlertCircle, Info, Check, X, ShieldCheck,
} from 'lucide-react'
import {
  isAIConfigured, AIError,
  generateSummary, improveBullets, suggestSkills, tailorToJob, runAtsCheck,
} from '../services/aiService'
import './AIAssistPanel.css'

const ACTIONS = [
  { id: 'summary', label: 'Generate summary', hint: 'Drafts a professional summary from your details.' },
  { id: 'bullets', label: 'Improve bullet points', hint: 'Rewrites one experience entry with action verbs.' },
  { id: 'skills', label: 'Suggest skills', hint: 'Proposes skills based on your target title.' },
  { id: 'tailor', label: 'Tailor to a job', hint: 'Aligns your summary to a specific job description.' },
  { id: 'ats', label: 'Run ATS check', hint: 'Flags formatting gaps and missing sections.' },
]

const EMPTY_STATE = { status: 'idle', result: null, error: null }

export default function AIAssistPanel({
  resume, onApplySummary, onApplyExperienceDescription, onApplySkills,
}) {
  const configured = isAIConfigured()

  const [action, setAction] = useState(null)
  const [state, setState] = useState(EMPTY_STATE)
  const [targetExperienceId, setTargetExperienceId] = useState(
    resume.experience[0]?.id ?? ''
  )
  const [jobDescription, setJobDescription] = useState('')

  const reset = () => {
    setAction(null)
    setState(EMPTY_STATE)
  }

  const run = async (actionId) => {
    setAction(actionId)
    setState({ status: 'loading', result: null, error: null })

    try {
      let result
      switch (actionId) {
        case 'summary':
          result = await generateSummary({ resume })
          break
        case 'bullets': {
          const entry = resume.experience.find((item) => item.id === targetExperienceId)
          if (!entry) throw new AIError('Add a work experience entry first.', 'NO_TARGET')
          result = await improveBullets({ entry, jobTitle: resume.personal.jobTitle })
          result = { ...result, entryId: entry.id }
          break
        }
        case 'skills':
          result = await suggestSkills({
            jobTitle: resume.personal.jobTitle,
            existing: resume.skills,
            experience: resume.experience,
          })
          break
        case 'tailor':
          if (jobDescription.trim().length < 40) {
            throw new AIError('Paste at least a few lines of the job description.', 'BAD_INPUT')
          }
          result = await tailorToJob({ resume, jobDescription })
          break
        case 'ats':
          result = await runAtsCheck({ resume })
          break
        default:
          throw new AIError('Unknown action.', 'UNKNOWN')
      }
      setState({ status: 'ready', result, error: null })
    } catch (error) {
      const message = error instanceof AIError
        ? error.message
        : 'Something went wrong while contacting the AI service.'
      setState({ status: 'error', result: null, error: message })
    }
  }

  const apply = () => {
    const { result } = state
    if (!result) return

    if (action === 'summary' && result.summary) onApplySummary(result.summary)
    if (action === 'bullets' && result.description) {
      onApplyExperienceDescription(result.entryId, result.description)
    }
    if (action === 'skills') {
      onApplySkills({ technical: result.technical, soft: result.soft })
    }
    if (action === 'tailor' && result.summary) onApplySummary(result.summary)

    reset()
  }

  return (
    <section className="ai-panel" aria-label="AI writing assistance">
      <header className="ai-panel__head">
        <Sparkles size={16} />
        <div>
          <h2>AI writing assistance</h2>
          <p>
            Suggestions are shown for review. Nothing is written into your resume until
            you press Apply.
          </p>
        </div>
      </header>

      {!configured && (
        <div className="ai-panel__setup">
          <Info size={16} />
          <div>
            <strong>AI is not connected</strong>
            <p>
              Set <code>VITE_AI_API_URL</code> in your <code>.env</code> file to point at
              the included backend, then restart the dev server. The backend holds the
              provider API key so it is never exposed to the browser.
            </p>
          </div>
        </div>
      )}

      <div className="ai-panel__actions">
        {ACTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="ai-action"
            onClick={() => run(item.id)}
            disabled={!configured || state.status === 'loading'}
          >
            <span className="ai-action__label">
              {state.status === 'loading' && action === item.id
                ? <Loader2 size={15} className="spin" />
                : <Sparkles size={15} />}
              {item.label}
            </span>
            <span className="ai-action__hint">{item.hint}</span>
          </button>
        ))}
      </div>

      {/* Extra inputs */}
      {(action === 'bullets' || state.status === 'ready') && resume.experience.length > 0 && (
        <label className="ai-panel__field">
          <span>Experience entry to rewrite</span>
          <select
            value={targetExperienceId}
            onChange={(event) => setTargetExperienceId(event.target.value)}
          >
            {resume.experience.map((item, index) => (
              <option key={item.id} value={item.id}>
                {index + 1}. {item.role || 'Untitled role'}{item.company ? ` — ${item.company}` : ''}
              </option>
            ))}
          </select>
        </label>
      )}

      {action === 'tailor' && (
        <label className="ai-panel__field">
          <span>Paste the job description</span>
          <textarea
            rows={6}
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            placeholder="Paste the responsibilities and requirements from the job posting…"
          />
        </label>
      )}

      {/* States */}
      {state.status === 'loading' && (
        <div className="ai-panel__loading">
          <Loader2 size={16} className="spin" />
          <span>Contacting the AI service…</span>
        </div>
      )}

      {state.status === 'error' && (
        <div className="ai-panel__error">
          <AlertCircle size={16} />
          <span>{state.error}</span>
          <button type="button" onClick={reset} aria-label="Dismiss">
            <X size={14} />
          </button>
        </div>
      )}

      {state.status === 'ready' && state.result && (
        <div className="ai-panel__review">
          <header className="ai-panel__review-head">
            <ShieldCheck size={15} />
            <span>Review before applying</span>
          </header>

          {state.result.summary && (
            <p className="ai-panel__result-text">{state.result.summary}</p>
          )}

          {state.result.description && (
            <pre className="ai-panel__result-text ai-panel__result-text--pre">
              {state.result.description}
            </pre>
          )}

          {(state.result.technical || state.result.soft) && (
            <div className="ai-panel__chips">
              {[...(state.result.technical || []), ...(state.result.soft || [])].map((skill) => (
                <span key={skill} className="ai-chip">{skill}</span>
              ))}
            </div>
          )}

          {state.result.keywords && state.result.keywords.length > 0 && (
            <div className="ai-panel__chips">
              {state.result.keywords.map((keyword) => (
                <span key={keyword} className="ai-chip ai-chip--muted">{keyword}</span>
              ))}
            </div>
          )}

          {state.result.issues && (
            <ul className="ai-panel__issues">
              {state.result.issues.map((issue, index) => (
                <li key={index} className={`ai-issue ai-issue--${issue.severity || 'info'}`}>
                  <strong>{issue.severity === 'high' ? 'High' : issue.severity === 'medium' ? 'Medium' : 'Low'}</strong>
                  <span>{issue.message}</span>
                </li>
              ))}
            </ul>
          )}

          {state.result.missing && state.result.missing.length > 0 && (
            <p className="ai-panel__missing">
              Missing sections: {state.result.missing.join(', ')}
            </p>
          )}

          <div className="ai-panel__review-actions">
            {action !== 'ats' && (
              <button type="button" className="btn btn--primary btn--sm" onClick={apply}>
                <Check size={15} /> Apply changes
              </button>
            )}
            <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
              <X size={15} /> Discard
            </button>
          </div>
        </div>
      )}
    </section>
  )
}