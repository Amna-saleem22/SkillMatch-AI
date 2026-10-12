// src/utils/validation.js
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i

export function validatePersonal(personal) {
  const errors = {}

  if (!personal.fullName.trim()) errors.fullName = 'Full name is required.'

  if (!personal.email.trim()) errors.email = 'Email is required.'
  else if (!EMAIL_RE.test(personal.email.trim())) errors.email = 'Enter a valid email address.'

  if (personal.phone && personal.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Enter a valid phone number.'
  }

  ;['website', 'linkedin', 'github'].forEach((key) => {
    const value = personal[key]
    if (value && !URL_RE.test(value.trim())) errors[key] = 'Enter a valid URL.'
  })

  return errors
}

export function validateResume(resume) {
  const personal = validatePersonal(resume.personal)
  const sections = {}

  if (!resume.summary.trim()) {
    sections.summary = 'A summary helps recruiters scan your resume quickly.'
  }

  const incompleteExperience = resume.experience.some(
    (item) => !item.role.trim() || !item.company.trim()
  )
  if (resume.experience.length > 0 && incompleteExperience) {
    sections.experience = 'Every work experience entry needs a job title and company.'
  }

  const incompleteEducation = resume.education.some(
    (item) => !item.school.trim() || !item.degree.trim()
  )
  if (resume.education.length > 0 && incompleteEducation) {
    sections.education = 'Every education entry needs an institution and a degree.'
  }

  if (resume.skills.technical.length === 0) {
    sections.skills = 'Add at least one technical skill.'
  }

  return { personal, sections }
}

export function hasErrors(errors = {}) {
  const personal = Object.keys(errors.personal || {}).length
  const sections = Object.values(errors.sections || {})
    .reduce((total, section) => total + Object.keys(section || {}).length, 0)
  return personal + sections > 0
}

export function firstErrorMessage(errors = {}) {
  const personalEntries = Object.entries(errors.personal || {})
  if (personalEntries.length > 0) return personalEntries[0][1]

  const sectionEntries = Object.entries(errors.sections || {})
  if (sectionEntries.length > 0) {
    const value = sectionEntries[0][1]
    return typeof value === 'string' ? value : 'Please complete the highlighted sections.'
  }

  return 'Please review your resume before exporting.'
}