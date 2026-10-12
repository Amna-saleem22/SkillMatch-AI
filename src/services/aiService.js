// src/services/aiService.js
/**
 * Frontend AI client.
 *
 * The browser never talks to an AI provider directly and never holds an API
 * key. All requests go to a backend endpoint configured through the
 * VITE_AI_API_URL environment variable (see .env.example and backend/server.js).
 *
 * If VITE_AI_API_URL is not set, `isAIConfigured()` returns false and the UI
 * shows a setup notice instead of pretending AI results exist.
 */

const ENDPOINT = (import.meta.env.VITE_AI_API_URL || '').replace(/\/+$/, '')
const TIMEOUT_MS = 30000

export class AIError extends Error {
  constructor(message, code = 'AI_ERROR') {
    super(message)
    this.name = 'AIError'
    this.code = code
  }
}

export function isAIConfigured() {
  return Boolean(ENDPOINT)
}

export function getAIConfiguration() {
  return { endpoint: ENDPOINT || null, configured: Boolean(ENDPOINT) }
}

async function request(task, payload) {
  if (!isAIConfigured()) {
    throw new AIError(
      'AI features are not configured. Set VITE_AI_API_URL to enable them.',
      'NOT_CONFIGURED'
    )
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS)

  let response
  try {
    response = await fetch(`${ENDPOINT}/api/ai/${task}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
  } catch (error) {
    clearTimeout(timeout)
    if (error.name === 'AbortError') {
      throw new AIError('The AI service took too long to respond.', 'TIMEOUT')
    }
    throw new AIError('Could not reach the AI service. Check your connection.', 'NETWORK')
  } finally {
    clearTimeout(timeout)
  }

  if (!response.ok) {
    const detail = await response.json().catch(() => null)
    throw new AIError(
      detail?.error || `AI service responded with status ${response.status}.`,
      'SERVER'
    )
  }

  const data = await response.json().catch(() => null)
  if (!data || typeof data.result !== 'object' || data.result === null) {
    throw new AIError('The AI service returned an unexpected response.', 'BAD_RESPONSE')
  }

  return data.result
}

/* ---- Task wrappers ---- */

export const generateSummary = ({ resume }) =>
  request('summary', {
    jobTitle: resume.personal.jobTitle,
    summary: resume.summary,
    experience: resume.experience,
    skills: resume.skills,
  })

export const improveBullets = ({ entry, jobTitle }) =>
  request('bullets', { entry, jobTitle })

export const suggestSkills = ({ jobTitle, existing, experience }) =>
  request('skills', { jobTitle, existing, experience })

export const tailorToJob = ({ resume, jobDescription }) =>
  request('tailor', {
    jobDescription,
    jobTitle: resume.personal.jobTitle,
    summary: resume.summary,
    experience: resume.experience,
  })

export const runAtsCheck = ({ resume }) =>
  request('ats', { resume })