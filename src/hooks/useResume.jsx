// src/hooks/useResume.js
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { blankItem, emptyResume } from '../data/resumeDefaults'
import {
  clearDraft, getResume, loadDraft, saveDraft, saveResume,
} from '../services/resumeStorage'
import { computeCompleteness } from '../utils/resumeHelpers'

const AUTOSAVE_DELAY = 700

/**
 * Owns the resume document, exposes granular updaters, and keeps a
 * debounced autosave of the working draft in localStorage.
 */
export default function useResume(resumeId) {
  const [resume, setResume] = useState(() => {
    if (resumeId) {
      const saved = getResume(resumeId)
      if (saved) return saved
    }
    return loadDraft() || emptyResume()
  })

  const [status, setStatus] = useState({ state: 'idle', at: null })
  const timerRef = useRef(null)

  // Debounced autosave of the working draft
  useEffect(() => {
    setStatus((prev) => ({ ...prev, state: 'saving' }))
    clearTimeout(timerRef.current)

    timerRef.current = setTimeout(() => {
      const ok = saveDraft(resume)
      setStatus({ state: ok ? 'saved' : 'error', at: Date.now() })
    }, AUTOSAVE_DELAY)

    return () => clearTimeout(timerRef.current)
  }, [resume])

  /* ---- Updaters ---- */

  const updatePersonal = useCallback((key, value) => {
    setResume((prev) => ({ ...prev, personal: { ...prev.personal, [key]: value } }))
  }, [])

  const updateField = useCallback((key, value) => {
    setResume((prev) => ({ ...prev, [key]: value }))
  }, [])

  const patchResume = useCallback((patch) => {
    setResume((prev) => ({ ...prev, ...patch }))
  }, [])

  const addItem = useCallback((section) => {
    setResume((prev) => ({ ...prev, [section]: [...prev[section], blankItem[section]()] }))
  }, [])

  const updateItem = useCallback((section, id, key, value) => {
    setResume((prev) => ({
      ...prev,
      [section]: prev[section].map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      ),
    }))
  }, [])

  const removeItem = useCallback((section, id) => {
    setResume((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id),
    }))
  }, [])

  const moveItem = useCallback((section, id, direction) => {
    setResume((prev) => {
      const items = [...prev[section]]
      const from = items.findIndex((item) => item.id === id)
      const to = from + direction
      if (from < 0 || to < 0 || to >= items.length) return prev
      ;[items[from], items[to]] = [items[to], items[from]]
      return { ...prev, [section]: items }
    })
  }, [])

  const setSkills = useCallback((key, list) => {
    setResume((prev) => ({ ...prev, skills: { ...prev.skills, [key]: list } }))
  }, [])

  const setTemplate = useCallback((template) => {
    setResume((prev) => ({ ...prev, template }))
  }, [])

  /* ---- Persistence ---- */

  const persist = useCallback(() => {
    const record = saveResume(resume)
    setResume((prev) => ({ ...prev, id: record.id, updatedAt: record.updatedAt }))
    saveDraft(record)
    setStatus({ state: 'saved', at: Date.now() })
    return record
  }, [resume])

  const load = useCallback((id) => {
    const found = getResume(id)
    if (found) setResume(found)
  }, [])

  const reset = useCallback(() => {
    clearDraft()
    setResume(emptyResume())
  }, [])

  const completeness = useMemo(() => computeCompleteness(resume), [resume])

  return {
    resume,
    setResume,
    status,
    completeness,
    updatePersonal,
    updateField,
    patchResume,
    addItem,
    updateItem,
    removeItem,
    moveItem,
    setSkills,
    setTemplate,
    persist,
    load,
    reset,
  }
}