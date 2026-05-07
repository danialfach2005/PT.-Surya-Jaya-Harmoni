import { logDebug } from './logger'
import { useAutoFixStore } from './autoFixStore'

/**
 * Detects animation overload and reduced-motion preference, then applies
 * the appropriate CSS class to throttle or disable heavy animations.
 *
 * Strategy:
 *  1. Honour OS-level `prefers-reduced-motion` preference.
 *  2. Count active CSS animations in the document; if > threshold, pause them.
 *  3. Observe future preference changes (user switches OS setting live).
 *
 * Returns a cleanup function.
 */
export const animationFix = (): (() => void) => {
  const ANIMATION_COUNT_THRESHOLD = 20

  const applyReducedMotion = () => {
    document.documentElement.classList.add('reduce-motion')
    logDebug('INFO', '[ANIMATION_FIX] Reduced-motion mode activated', {
      reason: 'prefers-reduced-motion media query',
    })
  }

  const removeReducedMotion = () => {
    document.documentElement.classList.remove('reduce-motion')
    logDebug('INFO', '[ANIMATION_FIX] Full-motion mode restored', {})
  }

  const checkAnimationCount = () => {
    // Count elements that currently have running animations
    const all = document.querySelectorAll('*')
    let runningCount = 0

    all.forEach((el) => {
      const style = window.getComputedStyle(el)
      if (
        style.animationName !== 'none' &&
        style.animationPlayState === 'running' &&
        style.animationDuration !== '0s'
      ) {
        runningCount++
      }
    })

    if (runningCount > ANIMATION_COUNT_THRESHOLD) {
      logDebug('INFO', `[ANIMATION_FIX] High animation count: ${runningCount}`, {
        count: runningCount,
        threshold: ANIMATION_COUNT_THRESHOLD,
      })

      useAutoFixStore.getState().addIssue({
        type: 'ANIMATION_OVERLOAD',
        message: `${runningCount} concurrent animations detected (threshold: ${ANIMATION_COUNT_THRESHOLD})`,
        data: { count: runningCount },
      })

      document.documentElement.classList.add('animation-throttle')
    } else {
      document.documentElement.classList.remove('animation-throttle')
    }
  }

  // 1. Check reduced-motion preference
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (mediaQuery.matches) {
    applyReducedMotion()
  }

  // 2. Listen for live changes
  const handleMediaChange = (e: MediaQueryListEvent) => {
    if (e.matches) {
      applyReducedMotion()
    } else {
      removeReducedMotion()
    }
  }
  mediaQuery.addEventListener('change', handleMediaChange)

  // 3. Periodically audit animation count
  const auditInterval = setInterval(checkAnimationCount, 5000)

  return () => {
    mediaQuery.removeEventListener('change', handleMediaChange)
    clearInterval(auditInterval)
  }
}
