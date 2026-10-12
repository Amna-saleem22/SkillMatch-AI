// src/services/resumeStorage.js
import { uid } from '../utils/resumeHelpers'

const DRAFT_KEY = 'arb:draft:v1'
const LIST_KEY = 'arb:resumes:v1'

function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

/* ---- Working draft ---- */

export function loadDraft() {
  return readJSON(DRAFT_KEY, null)
}

export function saveDraft(resume) {
  return writeJSON(DRAFT_KEY, { ...resume, updatedAt: Date.now() })
}

export function clearDraft() {
  try {
    window.localStorage.removeItem(DRAFT_KEY)
  } catch {
    /* storage unavailable */
  }
}

/* ---- Saved resume library ---- */

export function listResumes() {
  const list = readJSON(LIST_KEY, [])
  return [...list].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
}

export function getResume(id) {
  return listResumes().find((resume) => resume.id === id) || null
}

export function saveResume(resume) {
  const list = readJSON(LIST_KEY, [])
  const now = Date.now()
  const record = { ...resume, id: resume.id || uid(), updatedAt: now }
  const index = list.findIndex((item) => item.id === record.id)

  if (index >= 0) list[index] = record
  else list.unshift(record)

  writeJSON(LIST_KEY, list)
  return record
}

export function deleteResume(id) {
  const list = readJSON(LIST_KEY, []).filter((resume) => resume.id !== id)
  writeJSON(LIST_KEY, list)
  return list
}

export function duplicateResume(id) {
  const source = getResume(id)
  if (!source) return null

  const copy = {
    ...structuredClone(source),
    id: uid(),
    title: `${source.title} (Copy)`,
    updatedAt: Date.now(),
  }

  const list = readJSON(LIST_KEY, [])
  list.unshift(copy)
  writeJSON(LIST_KEY, list)
  return copy
}