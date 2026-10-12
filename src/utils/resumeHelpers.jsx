// src/utils/resumeHelpers.js
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const uid = () => Math.random().toString(36).slice(2, 10)

export function formatDate(value) {
  if (!value) return ''
  const [year, month] = String(value).split('-')
  if (!month) return year
  const index = Number(month) - 1
  return `${MONTHS[index] ?? month} ${year}`
}

export function formatRange(start, end, current) {
  const from = formatDate(start)
  const to = current ? 'Present' : formatDate(end)
  if (!from && !to) return ''
  if (!from) return to
  if (!to) return from
  return `${from} – ${to}`
}

export function toLines(text = '') {
  return String(text).split('\n').map((line) => line.trim()).filter(Boolean)
}

export function toBullets(text = '') {
  return toLines(text).map((line) => line.replace(/^[-•*–]\s*/, ''))
}

export function normalizeUrl(url = '') {
  const trimmed = String(url).trim()
  if (!trimmed) return ''
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

export function displayUrl(url = '') {
  return String(url).replace(/^https?:\/\//i, '').replace(/\/+$/, '')
}

export function fileNameFromName(name = '') {
  const base = String(name).trim() || 'Resume'
  const slug = base.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '')
  return `${slug || 'Resume'}-Resume.pdf`
}

export function initials(name = '') {
  return String(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export function dedupe(list = []) {
  const seen = new Set()
  return list.filter((item) => {
    const key = String(item).trim().toLowerCase()
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function isResumeEmpty(resume) {
  return (
    !resume.personal.fullName.trim() &&
    !resume.summary.trim() &&
    resume.experience.length === 0 &&
    resume.education.length === 0 &&
    resume.skills.technical.length === 0
  )
}

/** Simple completeness signal for the builder progress meter. */
export function computeCompleteness(resume) {
  const checks = [
    { label: 'contact details', done: Boolean(resume.personal.fullName && resume.personal.email) },
    { label: 'job title', done: Boolean(resume.personal.jobTitle) },
    { label: 'professional summary', done: resume.summary.trim().length >= 60 },
    { label: 'work experience', done: resume.experience.length > 0 },
    { label: 'education', done: resume.education.length > 0 },
    { label: 'technical skills', done: resume.skills.technical.length >= 3 },
    { label: 'projects', done: resume.projects.length > 0 },
  ]

  const completed = checks.filter((check) => check.done).length
  return {
    percent: Math.round((completed / checks.length) * 100),
    missing: checks.filter((check) => !check.done).map((check) => check.label),
  }
}