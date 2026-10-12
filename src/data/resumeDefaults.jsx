// src/data/resumeDefaults.js
import { uid } from '../utils/resumeHelpers'

export const TEMPLATES = [
  { id: 'modern', name: 'Modern', tagline: 'A navy accent bar with a clean two-column header.', accent: '#1e3a8a' },
  { id: 'minimal', name: 'Minimal', tagline: 'Typography-first single column with generous white space.', accent: '#111827' },
  { id: 'corporate', name: 'Corporate', tagline: 'Formal serif headings built for enterprise and finance roles.', accent: '#0f172a' },
  { id: 'creative', name: 'Creative', tagline: 'A tinted sidebar that keeps your contact details out of the way.', accent: '#0e7490' },
]

export const emptyResume = () => ({
  id: null,
  title: 'Untitled Resume',
  template: 'modern',
  updatedAt: null,
  personal: {
    fullName: '', jobTitle: '', email: '', phone: '', location: '',
    website: '', linkedin: '', github: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: { technical: [], soft: [] },
  projects: [],
  certifications: [],
  languages: [],
  awards: [],
  volunteer: [],
})

export const blankItem = {
  experience: () => ({
    id: uid(), company: '', role: '', location: '',
    startDate: '', endDate: '', current: false, description: '',
  }),
  education: () => ({
    id: uid(), school: '', degree: '', field: '', location: '',
    startDate: '', endDate: '', grade: '',
  }),
  projects: () => ({ id: uid(), name: '', link: '', tech: '', description: '' }),
  certifications: () => ({ id: uid(), name: '', issuer: '', date: '', link: '' }),
  languages: () => ({ id: uid(), name: '', level: 'Fluent' }),
  awards: () => ({ id: uid(), title: '', issuer: '', date: '', description: '' }),
  volunteer: () => ({ id: uid(), org: '', role: '', startDate: '', endDate: '', description: '' }),
}