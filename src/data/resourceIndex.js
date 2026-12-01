// =============================================================================
// BetterRepository - Resource Index
// =============================================================================
// Single registry over every browsable collection. Powers the My Collection
// page, per-resource deep links (Copy Link), and Pack export: all of them
// resolve a raw resource ID to { type, label, route, tab, item } and can
// extract the item's full text content regardless of its storage shape.
// All 359 IDs are unique across collections, so raw-ID lookup is safe.
// =============================================================================

import { COMPONENTS, SETS, getSetContent } from './aiInstructions'
import { TEMPLATES } from './plotComponents'
import { STORY_CARDS, STORY_CARD_TEMPLATES, STORY_CARD_COMMAND_PRESETS } from './storyCards'
import { SCRIPTS, hasCodeContent } from './scripts'

// Type IDs mirror src/composables/useGlobalSearch.js RESOURCE_TYPES.
// `tab` is the list-page tab that contains the item.
export const RESOURCE_TYPES = [
  { type: 'ai-instructions', label: 'AI Instructions', sublabel: 'Components', route: '/ai-instructions', tab: 'collection', items: COMPONENTS },
  { type: 'ai-sets', label: 'AI Instructions', sublabel: 'Sets', route: '/ai-instructions', tab: 'sets', items: SETS },
  { type: 'plot-components', label: 'Plot Components', sublabel: 'Templates', route: '/plot-components', tab: 'templates', items: TEMPLATES },
  { type: 'story-cards', label: 'Story Cards', sublabel: 'Examples', route: '/story-cards', tab: 'examples', items: STORY_CARDS },
  { type: 'story-card-templates', label: 'Story Cards', sublabel: 'Templates', route: '/story-cards', tab: 'examples', items: STORY_CARD_TEMPLATES },
  { type: 'story-card-presets', label: 'Story Cards', sublabel: 'Command Presets', route: '/story-cards', tab: 'presets', items: STORY_CARD_COMMAND_PRESETS },
  { type: 'scripts', label: 'Scripts', sublabel: 'Collection', route: '/scripts', tab: 'collection', items: SCRIPTS },
]

const typeLabel = (t) => `${t.label} — ${t.sublabel}`

/**
 * Resolve a raw resource ID to its registry entry:
 * { id, type, label, sublabel, typeLabel, route, tab, item } or null.
 */
export function findResource(id) {
  if (!id) return null
  for (const t of RESOURCE_TYPES) {
    const item = t.items.find(i => i.id === id)
    if (item) {
      return {
        id,
        type: t.type,
        label: t.label,
        sublabel: t.sublabel,
        typeLabel: typeLabel(t),
        route: t.route,
        tab: t.tab,
        item,
      }
    }
  }
  return null
}

const variantsText = (item) => {
  if (typeof item.content === 'string' && item.content) return item.content
  if (Array.isArray(item.variants) && item.variants.length > 0) {
    return item.variants.map(v => `${v.label}:\n${v.content}`).join('\n\n')
  }
  return typeof item.content === 'string' ? item.content : ''
}

const scriptText = async (script) => {
  if (script.releaseStatus === 'unpublished') return ''
  if (!hasCodeContent(script)) {
    // Link-only script: no code to export, so export its pointers instead.
    const lines = [script.name]
    if (script.description) lines.push('', script.description)
    const links = []
    if (script.githubUrl) links.push(`GitHub: ${script.githubUrl}`)
    if (script.externalUrl) links.push(`External: ${script.externalUrl}`)
    if (script.scenarioLink) links.push(`Scenario: ${script.scenarioLink}`)
    if (links.length > 0) lines.push('', ...links)
    return lines.join('\n')
  }
  if (typeof script.content === 'string' && script.content) return script.content
  if (script.contentLoader) {
    const content = await script.contentLoader()
    if (content) return content
  }
  if (script.files && Object.keys(script.files).length > 0) {
    return Object.entries(script.files)
      .map(([type, content]) => `// ===== ${type.toUpperCase()} =====\n\n${content}`)
      .join('\n\n')
  }
  if (script.fileLoaders) {
    const parts = []
    for (const [type, loader] of Object.entries(script.fileLoaders)) {
      const content = await loader()
      if (content) parts.push(`// ===== ${type.toUpperCase()} =====\n\n${content}`)
    }
    return parts.join('\n\n')
  }
  return ''
}

/**
 * Extract the full exportable text for a registry entry (from findResource).
 * Async because script contents are lazily loaded.
 */
export async function getItemText(entry) {
  if (!entry) return ''
  const item = entry.item
  switch (entry.type) {
    case 'ai-sets':
      return getSetContent(item) || ''
    case 'story-cards':
    case 'story-card-templates': {
      const parts = []
      if (item.triggers) parts.push(`Triggers: ${item.triggers}`)
      if (item.entry) parts.push(item.entry)
      return parts.join('\n\n')
    }
    case 'story-card-presets':
      return item.command || ''
    case 'scripts':
      return scriptText(item)
    default:
      return variantsText(item)
  }
}

/**
 * Build a combined export document for a list of registry entries.
 * Format: header line, then one `===== Name (TypeLabel) =====` section each.
 */
export async function buildItemsText(entries, title = 'Pack') {
  const sections = []
  for (const entry of entries) {
    const text = await getItemText(entry)
    if (!text) continue
    sections.push(`===== ${entry.item.name} (${entry.typeLabel}) =====\n\n${text}`)
  }
  return `# BetterRepository ${title} — ${sections.length} items\n\n${sections.join('\n\n')}\n`
}
