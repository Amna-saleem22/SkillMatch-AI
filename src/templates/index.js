// src/templates/index.js
import ModernTemplate from './ModernTemplate'
import MinimalTemplate from './MinimalTemplate'
import CorporateTemplate from './CorporateTemplate'
import CreativeTemplate from './CreativeTemplate'

export const templateMap = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  corporate: CorporateTemplate,
  creative: CreativeTemplate,
}

export function getTemplate(id) {
  return templateMap[id] || ModernTemplate
}

export default templateMap