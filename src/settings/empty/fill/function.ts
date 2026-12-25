import { stripComments } from 'jsonc-parser'

export function fillSettingsEmpty(text: string): string {
  if (stripComments(text).trim() === '') {
    return `{}${text}`
  }
  return text
}
