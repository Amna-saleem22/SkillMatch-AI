// src/data/sampleResume.js
import { emptyResume } from './resumeDefaults'

/** Read-only sample used for landing page previews. Never edited by the user. */
export const sampleResume = {
  ...emptyResume(),
  template: 'modern',
  personal: {
    fullName: 'Amna Saleem',
    jobTitle: 'Senior Frontend Engineer',
    email: 'amna.saleem@example.com',
    phone: '+92 300 1234567',
    location: 'Lahore, Pakistan',
    website: 'amnasaleem.dev',
    linkedin: 'linkedin.com/in/amnasaleem',
    github: 'github.com/amnasaleem',
  },
  summary:
    'Frontend engineer with 6 years building accessible, high-traffic React applications. Led a dashboard migration to a shared component library that cut page load time by 40% and reduced UI defects across four product teams.',
  experience: [
    {
      id: 's-exp-1',
      role: 'Senior Frontend Engineer',
      company: 'Northwind Technologies',
      location: 'Remote',
      startDate: '2022-03',
      endDate: '',
      current: true,
      description:
        'Led the migration of a legacy analytics dashboard to React and a shared component library, reducing page load time by 40%.\nIntroduced automated accessibility checks into CI, cutting reported a11y defects by 65%.\nMentored four engineers and established a component review process adopted org-wide.',
    },
    {
      id: 's-exp-2',
      role: 'Frontend Engineer',
      company: 'Brightline Systems',
      location: 'Lahore, Pakistan',
      startDate: '2019-06',
      endDate: '2022-02',
      current: false,
      description:
        'Rebuilt the checkout flow, lifting mobile conversion by 12%.\nShipped a design-token pipeline that removed 300 lines of duplicated CSS per release.',
    },
  ],
  education: [
    {
      id: 's-edu-1',
      school: 'University of Engineering and Technology',
      degree: 'BSc',
      field: 'Computer Science',
      location: 'Lahore, Pakistan',
      startDate: '2015-09',
      endDate: '2019-05',
      grade: '3.7 / 4.0',
    },
  ],
  skills: {
    technical: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'GraphQL', 'Vite', 'Playwright'],
    soft: ['Technical leadership', 'Mentoring', 'Cross-functional collaboration'],
  },
  projects: [
    {
      id: 's-proj-1',
      name: 'Design System Starter',
      link: 'github.com/amnasaleem/design-system',
      tech: 'React, Storybook, Rollup',
      description:
        'Published a 40-component library adopted by six product teams.\nReduced duplicate UI code across the organisation by roughly 30%.',
    },
  ],
  certifications: [
    {
      id: 's-cert-1',
      name: 'AWS Certified Developer – Associate',
      issuer: 'Amazon Web Services',
      date: '2023-08',
      link: '',
    },
  ],
  languages: [
    { id: 's-lang-1', name: 'English', level: 'Fluent' },
    { id: 's-lang-2', name: 'Urdu', level: 'Native' },
  ],
  awards: [
    {
      id: 's-award-1',
      title: 'Engineer of the Year',
      issuer: 'Northwind Technologies',
      date: '2024-01',
      description: 'Recognised for leading the platform migration without customer downtime.',
    },
  ],
  volunteer: [
    {
      id: 's-vol-1',
      org: 'Code for Pakistan',
      role: 'Frontend Mentor',
      startDate: '2021-01',
      endDate: '2022-06',
      description: 'Mentored 12 junior developers through a 10-week frontend bootcamp.',
    },
  ],
}