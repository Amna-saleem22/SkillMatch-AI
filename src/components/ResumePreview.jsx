// src/components/ResumePreview.jsx
import { useEffect, useRef, useState } from 'react'
import { getTemplate } from '../templates'
import './ResumePreview.css'

const A4_WIDTH = 794
const A4_HEIGHT = 1123

/**
 * Renders the resume document at true A4 pixel width and scales it down
 * to fit the available space. The unscaled sheet is exposed via `sheetRef`
 * so the PDF service can export it at full resolution.
 */
export default function ResumePreview({ resume, sheetRef, className = '' }) {
  const wrapperRef = useRef(null)
  const sheetNodeRef = useRef(null)
  const [scale, setScale] = useState(1)
  const [sheetHeight, setSheetHeight] = useState(A4_HEIGHT)

  // Publish the raw sheet element to the parent (used for PDF export)
  useEffect(() => {
    if (sheetRef) sheetRef(sheetNodeRef.current)
  }, [sheetRef, resume])

  // Fit to container width
  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return undefined

    const observer = new ResizeObserver(([entry]) => {
      const available = entry.contentRect.width
      setScale(Math.min(1, available / A4_WIDTH))
    })
    observer.observe(wrapper)
    return () => observer.disconnect()
  }, [])

  // Track document height so multi-page resumes do not get clipped
  useEffect(() => {
    const sheet = sheetNodeRef.current
    if (!sheet) return undefined

    const measure = () => setSheetHeight(sheet.scrollHeight || A4_HEIGHT)
    const observer = new ResizeObserver(measure)
    observer.observe(sheet)
    measure()

    return () => observer.disconnect()
  }, [resume])

  const Template = getTemplate(resume.template)

  return (
    <div
      ref={wrapperRef}
      className={`resume-preview ${className}`.trim()}
      style={{ height: Math.round(sheetHeight * scale) }}
    >
      <div
        className="resume-preview__scaler"
        style={{ transform: `scale(${scale})`, width: A4_WIDTH }}
      >
        <div className="resume-preview__sheet" ref={sheetNodeRef}>
          <Template resume={resume} />
        </div>
      </div>
    </div>
  )
}