import { logDebug } from './logger'

/**
 * Guards against hydration mismatches by verifying we are running
 * in a browser context before accessing any DOM / window APIs.
 *
 * Returns `true` when running client-side (safe to access DOM),
 * `false` when running server-side (e.g., during Next.js SSR).
 *
 * Usage:
 *   if (!hydrationFix()) return
 *   // safe to touch window / document here
 */
export const hydrationFix = (): boolean => {
  const isClient = typeof window !== 'undefined'

  if (!isClient) {
    // Running on server — skip DOM operations
    return false
  }

  // Detect common hydration-mismatch symptom: React root not yet hydrated
  const root = document.getElementById('__next') ?? document.getElementById('root')
  if (root && root.childElementCount === 0) {
    logDebug('INFO', '[HYDRATION] Root element is empty — possible hydration delay', {
      rootId: root.id,
    })
  }

  return true
}

/**
 * Tiny helper: run `fn` only when the DOM is ready.
 * Handles cases where the script runs before DOMContentLoaded.
 */
export const onClientReady = (fn: () => void): void => {
  if (typeof window === 'undefined') return

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn, { once: true })
  } else {
    fn()
  }
}
