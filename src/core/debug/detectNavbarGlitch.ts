import { logDebug } from './logger'
import { useAutoFixStore } from './autoFixStore'

/**
 * Polls the navbar's bounding-rect position every second.
 * If the top position shifts > 5px unexpectedly, it classifies it as a
 * NAVBAR_GLITCH, logs it, adds it to the AutoFixStore, and dispatches a
 * custom DOM event so the autoFixNavbar engine can respond.
 *
 * Returns a cleanup function to cancel the interval.
 */
export const detectNavbarGlitch = (): (() => void) => {
  const navbar = document.getElementById('main-navbar')
  if (!navbar) return () => {}

  let lastTop = navbar.getBoundingClientRect().top

  const intervalId = setInterval(() => {
    const currentTop = navbar.getBoundingClientRect().top
    const delta = Math.abs(currentTop - lastTop)

    if (delta > 5) {
      logDebug('NAVBAR_GLITCH', 'Navbar position anomaly detected', {
        from: lastTop,
        to: currentTop,
        delta,
      })

      useAutoFixStore.getState().addIssue({
        type: 'NAVBAR_GLITCH',
        message: `Navbar shifted ${delta.toFixed(1)}px`,
        data: { from: lastTop, to: currentTop, delta },
      })

      window.dispatchEvent(new CustomEvent('AUTO_FIX_NAVBAR'))
    }

    lastTop = currentTop
  }, 1000)

  return () => clearInterval(intervalId)
}
