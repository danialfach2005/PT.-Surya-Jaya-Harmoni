'use client'

import { useEffect } from 'react'
import { logDebug } from './logger'

export const useScrollMonitor = () => {
  useEffect(() => {
    let lastY = window.scrollY
    let lastTime = Date.now()

    const handleScroll = () => {
      const currentY = window.scrollY
      const currentTime = Date.now()
      const deltaY = Math.abs(currentY - lastY)
      const deltaTime = currentTime - lastTime

      // Detect scroll jump (> 200px in < 50ms = likely a glitch)
      if (deltaY > 200 && deltaTime < 50) {
        logDebug('SCROLL_GLITCH', 'Scroll jump detected', {
          from: lastY,
          to: currentY,
          deltaY,
          deltaTime,
        })
      }

      lastY = currentY
      lastTime = currentTime
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
}
