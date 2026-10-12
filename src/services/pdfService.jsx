// src/services/pdfService.js
import html2pdf from 'html2pdf.js'

const A4_WIDTH_PX = 794

/**
 * Renders a detached, unscaled copy of the preview sheet so exports are
 * never affected by the on-screen zoom transform.
 */
function createExportClone(sheetElement) {
  const holder = document.createElement('div')
  holder.setAttribute('aria-hidden', 'true')
  holder.style.cssText = [
    'position: fixed',
    'left: -10000px',
    'top: 0',
    `width: ${A4_WIDTH_PX}px`,
    'background: #ffffff',
    'z-index: -1',
  ].join(';')

  const clone = sheetElement.cloneNode(true)
  clone.style.transform = 'none'
  clone.style.width = `${A4_WIDTH_PX}px`
  clone.style.boxShadow = 'none'
  clone.style.margin = '0'

  holder.appendChild(clone)
  document.body.appendChild(holder)

  return { holder, clone }
}

export async function downloadResumePdf(sheetElement, fileName = 'Resume.pdf', options = {}) {
  if (!sheetElement) {
    throw new Error('The resume preview is not ready yet.')
  }

  const { holder, clone } = createExportClone(sheetElement)

  try {
    await html2pdf()
      .set({
        margin: 0,
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff',
          windowWidth: A4_WIDTH_PX,
          scrollX: 0,
          scrollY: 0,
        },
        jsPDF: { unit: 'pt', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['css', 'legacy'], avoid: ['.tpl-entry', '.tpl-block'] },
      })
      .from(clone)
      .save()
  } catch (error) {
    throw new Error(
      error?.message
        ? `PDF export failed: ${error.message}`
        : 'PDF export failed. Please try again.'
    )
  } finally {
    if (holder.parentNode) holder.parentNode.removeChild(holder)
  }
}