// =============================================================================
// BetterRepository - Download Utility
// =============================================================================
// Extracted from ScriptItem.vue's downloadContent pattern so any component
// can save text as a file without duplicating the Blob/anchor dance.
// Returns true on success, false on failure; user feedback (toasts) is left
// to the caller.
// =============================================================================

export function downloadTextFile(text, filename) {
  try {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    return true
  } catch (err) {
    return false
  }
}
