// src/components/ResumeForm.jsx
import { useState } from 'react'
import {
  User, FileText, Briefcase, GraduationCap, Wrench, FolderGit2,
  BadgeCheck, Languages as LanguagesIcon, Trophy, HeartHandshake,
} from 'lucide-react'
import {
  FormSection, TextInput, TextArea, TagField, RepeatableSection,
} from './form/FormKit'
import './ResumeForm.css'

const SKILL_LEVELS = ['Basic', 'Conversational', 'Professional', 'Fluent', 'Native']

export default function ResumeForm({ resume, errors = {}, actions }) {
  const {
    updatePersonal, updateField, addItem, updateItem, removeItem, moveItem,
    setSkills, patchResume,
  } = actions

  const [open, setOpen] = useState('personal')
  const toggle = (key) => setOpen((current) => (current === key ? '' : key))

  const personalErrors = errors.personal || {}
  const sectionErrors = errors.sections || {}

  return (
    <form className="resume-form" onSubmit={(event) => event.preventDefault()} noValidate>
      {/* Personal information */}
      <FormSection
        id="personal"
        title="Personal Information"
        description="How employers reach you. Name and email are required."
        icon={User}
        open={open === 'personal'}
        onToggle={toggle}
      >
        <div className="form-grid form-grid--2">
          <TextInput
            label="Full name"
            required
            value={resume.personal.fullName}
            onChange={(value) => updatePersonal('fullName', value)}
            placeholder="Amna Saleem"
            autoComplete="name"
            error={personalErrors.fullName}
          />
          <TextInput
            label="Job title"
            value={resume.personal.jobTitle}
            onChange={(value) => updatePersonal('jobTitle', value)}
            placeholder="Senior Frontend Engineer"
          />
          <TextInput
            label="Email"
            required
            type="email"
            value={resume.personal.email}
            onChange={(value) => updatePersonal('email', value)}
            placeholder="amna@example.com"
            autoComplete="email"
            error={personalErrors.email}
          />
          <TextInput
            label="Phone"
            value={resume.personal.phone}
            onChange={(value) => updatePersonal('phone', value)}
            placeholder="+92 300 1234567"
            autoComplete="tel"
            error={personalErrors.phone}
          />
          <TextInput
            label="Location"
            value={resume.personal.location}
            onChange={(value) => updatePersonal('location', value)}
            placeholder="Lahore, Pakistan"
          />
          <TextInput
            label="Portfolio / website"
            value={resume.personal.website}
            onChange={(value) => updatePersonal('website', value)}
            placeholder="amnasaleem.dev"
            error={personalErrors.website}
          />
          <TextInput
            label="LinkedIn"
            value={resume.personal.linkedin}
            onChange={(value) => updatePersonal('linkedin', value)}
            placeholder="linkedin.com/in/amnasaleem"
            error={personalErrors.linkedin}
          />
          <TextInput
            label="GitHub"
            value={resume.personal.github}
            onChange={(value) => updatePersonal('github', value)}
            placeholder="github.com/amnasaleem"
            error={personalErrors.github}
          />
        </div>
      </FormSection>

      {/* Summary */}
      <FormSection
        id="summary"
        title="Professional Summary"
        description="Two to four sentences on who you are and what you deliver."
        icon={FileText}
        open={open === 'summary'}
        onToggle={toggle}
      >
        <TextArea
          label="Summary"
          value={resume.summary}
          onChange={(value) => updateField('summary', value)}
          rows={5}
          maxLength={900}
          showCount
          placeholder="Frontend engineer with 6 years building accessible, high-traffic React applications. Led the migration of a legacy dashboard to a component library, cutting page load time by 40%."
          hint="Tip: open AI assistance above to draft this from your experience."
          error={sectionErrors.summary}
        />
      </FormSection>

      {/* Experience */}
      <FormSection
        id="experience"
        title="Work Experience"
        description="Most recent role first. Focus on outcomes, not duties."
        icon={Briefcase}
        open={open === 'experience'}
        onToggle={toggle}
        badge={resume.experience.length || null}
      >
        <RepeatableSection
          items={resume.experience}
          onAdd={() => addItem('experience')}
          onRemove={(id) => removeItem('experience', id)}
          onMove={(id, direction) => moveItem('experience', id, direction)}
          addLabel="Add work experience"
          emptyText="No work experience yet. Add your first role to get started."
          renderItem={(item) => (
            <div className="form-grid form-grid--2">
              <TextInput
                label="Job title"
                value={item.role}
                onChange={(value) => updateItem('experience', item.id, 'role', value)}
                placeholder="Senior Frontend Engineer"
              />
              <TextInput
                label="Company"
                value={item.company}
                onChange={(value) => updateItem('experience', item.id, 'company', value)}
                placeholder="Northwind Technologies"
              />
              <TextInput
                label="Location"
                value={item.location}
                onChange={(value) => updateItem('experience', item.id, 'location', value)}
                placeholder="Remote / Lahore"
              />
              <div className="form-grid form-grid--2 form-grid--tight">
                <TextInput
                  label="Start"
                  type="month"
                  value={item.startDate}
                  onChange={(value) => updateItem('experience', item.id, 'startDate', value)}
                />
                <TextInput
                  label="End"
                  type="month"
                  value={item.endDate}
                  onChange={(value) => updateItem('experience', item.id, 'endDate', value)}
                  disabled={item.current}
                />
              </div>
              <label className="checkbox checkbox--full">
                <input
                  type="checkbox"
                  checked={item.current}
                  onChange={(event) =>
                    updateItem('experience', item.id, 'current', event.target.checked)
                  }
                />
                <span>I currently work here</span>
              </label>
              <TextArea
                label="Achievements"
                value={item.description}
                onChange={(value) => updateItem('experience', item.id, 'description', value)}
                rows={5}
                className="form-grid__full"
                placeholder={'Led the redesign of the checkout flow, lifting conversion 12%\nMentored 4 engineers and introduced a component review process'}
                hint="One achievement per line. AI assistance can rewrite these with stronger action verbs."
              />
            </div>
          )}
        />
      </FormSection>

      {/* Education */}
      <FormSection
        id="education"
        title="Education"
        description="Degrees, diplomas, and relevant coursework."
        icon={GraduationCap}
        open={open === 'education'}
        onToggle={toggle}
        badge={resume.education.length || null}
      >
        <RepeatableSection
          items={resume.education}
          onAdd={() => addItem('education')}
          onRemove={(id) => removeItem('education', id)}
          onMove={(id, direction) => moveItem('education', id, direction)}
          addLabel="Add education"
          emptyText="No education entries yet."
          renderItem={(item) => (
            <div className="form-grid form-grid--2">
              <TextInput
                label="Institution"
                value={item.school}
                onChange={(value) => updateItem('education', item.id, 'school', value)}
                placeholder="University of Engineering and Technology"
              />
              <TextInput
                label="Degree"
                value={item.degree}
                onChange={(value) => updateItem('education', item.id, 'degree', value)}
                placeholder="BSc"
              />
              <TextInput
                label="Field of study"
                value={item.field}
                onChange={(value) => updateItem('education', item.id, 'field', value)}
                placeholder="Computer Science"
              />
              <TextInput
                label="Location"
                value={item.location}
                onChange={(value) => updateItem('education', item.id, 'location', value)}
                placeholder="Lahore, Pakistan"
              />
              <div className="form-grid form-grid--2 form-grid--tight">
                <TextInput
                  label="Start"
                  type="month"
                  value={item.startDate}
                  onChange={(value) => updateItem('education', item.id, 'startDate', value)}
                />
                <TextInput
                  label="End"
                  type="month"
                  value={item.endDate}
                  onChange={(value) => updateItem('education', item.id, 'endDate', value)}
                />
              </div>
              <TextInput
                label="Grade / GPA"
                value={item.grade}
                onChange={(value) => updateItem('education', item.id, 'grade', value)}
                placeholder="3.7 / 4.0"
              />
            </div>
          )}
        />
      </FormSection>

      {/* Skills */}
      <FormSection
        id="skills"
        title="Skills"
        description="Separate each skill with a comma."
        icon={Wrench}
        open={open === 'skills'}
        onToggle={toggle}
      >
        <TagField
          label="Technical skills"
          value={resume.skills.technical}
          onChange={(next) => setSkills('technical', next)}
          placeholder="React, JavaScript, TypeScript, Node.js, GraphQL"
          hint="Tools, languages, and frameworks you can be interviewed on."
        />
        <TagField
          label="Soft skills"
          value={resume.skills.soft}
          onChange={(next) => setSkills('soft', next)}
          placeholder="Technical leadership, Cross-functional collaboration, Mentoring"
        />
      </FormSection>

      {/* Projects */}
      <FormSection
        id="projects"
        title="Projects"
        description="Side projects, open source, or notable internal work."
        icon={FolderGit2}
        open={open === 'projects'}
        onToggle={toggle}
        badge={resume.projects.length || null}
      >
        <RepeatableSection
          items={resume.projects}
          onAdd={() => addItem('projects')}
          onRemove={(id) => removeItem('projects', id)}
          onMove={(id, direction) => moveItem('projects', id, direction)}
          addLabel="Add project"
          emptyText="No projects yet."
          renderItem={(item) => (
            <div className="form-grid form-grid--2">
              <TextInput
                label="Project name"
                value={item.name}
                onChange={(value) => updateItem('projects', item.id, 'name', value)}
                placeholder="Design System Starter"
              />
              <TextInput
                label="Link"
                value={item.link}
                onChange={(value) => updateItem('projects', item.id, 'link', value)}
                placeholder="github.com/amnasaleem/design-system"
              />
              <TextInput
                label="Tech stack"
                value={item.tech}
                onChange={(value) => updateItem('projects', item.id, 'tech', value)}
                placeholder="React, Storybook, Rollup"
                className="form-grid__full"
              />
              <TextArea
                label="Description"
                value={item.description}
                onChange={(value) => updateItem('projects', item.id, 'description', value)}
                rows={4}
                className="form-grid__full"
                placeholder={'Published a 40-component library adopted by 6 product teams\nReduced duplicate UI code across the org by roughly 30%'}
                hint="One line per achievement."
              />
            </div>
          )}
        />
      </FormSection>

      {/* Certifications */}
      <FormSection
        id="certifications"
        title="Certifications"
        description="Licences and credentials that support your target role."
        icon={BadgeCheck}
        open={open === 'certifications'}
        onToggle={toggle}
        badge={resume.certifications.length || null}
      >
        <RepeatableSection
          items={resume.certifications}
          onAdd={() => addItem('certifications')}
          onRemove={(id) => removeItem('certifications', id)}
          onMove={(id, direction) => moveItem('certifications', id, direction)}
          addLabel="Add certification"
          emptyText="No certifications yet."
          renderItem={(item) => (
            <div className="form-grid form-grid--2">
              <TextInput
                label="Certification"
                value={item.name}
                onChange={(value) => updateItem('certifications', item.id, 'name', value)}
                placeholder="AWS Certified Developer – Associate"
              />
              <TextInput
                label="Issuing organisation"
                value={item.issuer}
                onChange={(value) => updateItem('certifications', item.id, 'issuer', value)}
                placeholder="Amazon Web Services"
              />
              <TextInput
                label="Date issued"
                type="month"
                value={item.date}
                onChange={(value) => updateItem('certifications', item.id, 'date', value)}
              />
              <TextInput
                label="Credential link"
                value={item.link}
                onChange={(value) => updateItem('certifications', item.id, 'link', value)}
                placeholder="credly.com/badges/…"
              />
            </div>
          )}
        />
      </FormSection>

      {/* Languages */}
      <FormSection
        id="languages"
        title="Languages"
        description="Spoken and written languages with proficiency."
        icon={LanguagesIcon}
        open={open === 'languages'}
        onToggle={toggle}
        badge={resume.languages.length || null}
      >
        <RepeatableSection
          items={resume.languages}
          onAdd={() => addItem('languages')}
          onRemove={(id) => removeItem('languages', id)}
          onMove={(id, direction) => moveItem('languages', id, direction)}
          addLabel="Add language"
          emptyText="No languages added yet."
          renderItem={(item) => (
            <div className="form-grid form-grid--2">
              <TextInput
                label="Language"
                value={item.name}
                onChange={(value) => updateItem('languages', item.id, 'name', value)}
                placeholder="Urdu"
              />
              <label className="field">
                <span className="field__label">Proficiency</span>
                <select
                  className="field__input"
                  value={item.level}
                  onChange={(event) =>
                    updateItem('languages', item.id, 'level', event.target.value)
                  }
                >
                  {SKILL_LEVELS.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </label>
            </div>
          )}
        />
      </FormSection>

      {/* Awards */}
      <FormSection
        id="awards"
        title="Awards & Achievements"
        description="Recognition that differentiates you from other candidates."
        icon={Trophy}
        open={open === 'awards'}
        onToggle={toggle}
        badge={resume.awards.length || null}
      >
        <RepeatableSection
          items={resume.awards}
          onAdd={() => addItem('awards')}
          onRemove={(id) => removeItem('awards', id)}
          onMove={(id, direction) => moveItem('awards', id, direction)}
          addLabel="Add award"
          emptyText="No awards added yet."
          renderItem={(item) => (
            <div className="form-grid form-grid--2">
              <TextInput
                label="Award"
                value={item.title}
                onChange={(value) => updateItem('awards', item.id, 'title', value)}
                placeholder="Engineer of the Year"
              />
              <TextInput
                label="Awarded by"
                value={item.issuer}
                onChange={(value) => updateItem('awards', item.id, 'issuer', value)}
                placeholder="Northwind Technologies"
              />
              <TextInput
                label="Date"
                type="month"
                value={item.date}
                onChange={(value) => updateItem('awards', item.id, 'date', value)}
              />
              <TextArea
                label="Why you received it"
                value={item.description}
                onChange={(value) => updateItem('awards', item.id, 'description', value)}
                rows={3}
                className="form-grid__full"
                placeholder="Recognised for leading the platform migration without customer downtime."
              />
            </div>
          )}
        />
      </FormSection>

      {/* Volunteer */}
      <FormSection
        id="volunteer"
        title="Volunteer Experience"
        description="Community work that shows initiative and leadership."
        icon={HeartHandshake}
        open={open === 'volunteer'}
        onToggle={toggle}
        badge={resume.volunteer.length || null}
      >
        <RepeatableSection
          items={resume.volunteer}
          onAdd={() => addItem('volunteer')}
          onRemove={(id) => removeItem('volunteer', id)}
          onMove={(id, direction) => moveItem('volunteer', id, direction)}
          addLabel="Add volunteer experience"
          emptyText="No volunteer experience yet."
          renderItem={(item) => (
            <div className="form-grid form-grid--2">
              <TextInput
                label="Organisation"
                value={item.org}
                onChange={(value) => updateItem('volunteer', item.id, 'org', value)}
                placeholder="Code for Pakistan"
              />
              <TextInput
                label="Role"
                value={item.role}
                onChange={(value) => updateItem('volunteer', item.id, 'role', value)}
                placeholder="Frontend Mentor"
              />
              <div className="form-grid form-grid--2 form-grid--tight">
                <TextInput
                  label="Start"
                  type="month"
                  value={item.startDate}
                  onChange={(value) => updateItem('volunteer', item.id, 'startDate', value)}
                />
                <TextInput
                  label="End"
                  type="month"
                  value={item.endDate}
                  onChange={(value) => updateItem('volunteer', item.id, 'endDate', value)}
                />
              </div>
              <TextArea
                label="What you did"
                value={item.description}
                onChange={(value) => updateItem('volunteer', item.id, 'description', value)}
                rows={3}
                className="form-grid__full"
                placeholder="Mentored 12 junior developers through a 10-week frontend bootcamp."
              />
            </div>
          )}
        />
      </FormSection>

      <div className="resume-form__footer">
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => patchResume({ updatedAt: Date.now() })}
        >
          Mark as reviewed
        </button>
        <p className="resume-form__footer-note">
          Drafts autosave to this browser. Use “Save Draft” to add it to My Resumes.
        </p>
      </div>
    </form>
  )
}