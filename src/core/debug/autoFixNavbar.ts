import { logDebug } from './logger'
import { useAutoFixStore } from './autoFixStore'

/**
 * Listens for the AUTO_FIX_NAVBAR custom event and applies GPU-composited
 * CSS properties to eliminate the flicker caused by paint-layer promotion
 * happening mid-scroll.
 *
 * Returns a cleanup function to remove the event listener.
 */
export const autoFixNavbar = (): (() => void) => {
  const handler = () => {
    const navbar = document.getElementById('main-navbar')
    if (!navbar) return

    // Promote to its own GPU layer to prevent repaints
    navbar.style.transform = 'translateZ(0)'
    navbar.style.willChange = 'transform'
    navbar.style.backfaceVisibility = 'hidden'
    // Ensure position is locked
    navbar.style.position = 'fixed'
    navbar.style.top = '0'
    navbar.style.left = '0'
    navbar.style.right = '0'
    navbar.style.zIndex = '9999'

    logDebug('INFO', '[AUTO_FIX] Navbar glitch patched — GPU layer promoted', {
      element: 'main-navbar',
      fix: 'translateZ(0) + willChange + backfaceVisibility',
    })

    // Find and resolve the issue in the store
    const { issues, resolveIssue } = useAutoFixStore.getState()
    const issue = issues.find((i) => i.type === 'NAVBAR_GLITCH')
    if (issue) resolveIssue(issue.id)
  }

  window.addEventListener('AUTO_FIX_NAVBAR', handler)
  return () => window.removeEventListener('AUTO_FIX_NAVBAR', handler)
}
