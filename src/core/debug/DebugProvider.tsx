'use client'

import { useEffect } from 'react'
import { useScrollMonitor } from '@/core/debug/useScrollMonitor'
import { initWebVitals } from '@/core/debug/webVitals'
import { logDebug } from '@/core/debug/logger'
import { detectNavbarGlitch } from '@/core/debug/detectNavbarGlitch'
import { autoFixNavbar } from '@/core/debug/autoFixNavbar'
import { animationFix } from '@/core/debug/animationFix'
import { hydrationFix } from '@/core/debug/hydrationFix'

export default function DebugProvider({ children }: { children: React.ReactNode }) {
  useScrollMonitor()

  useEffect(() => {
    // Guard: never run on server (Next.js SSR safety)
    if (!hydrationFix()) return

    // ── Core vitals & debug init ───────────────────────────────────────────
    initWebVitals()
    logDebug('INFO', '🤖 AI Auto-Fix System initialized', {
      userAgent: navigator.userAgent,
      viewport: { width: window.innerWidth, height: window.innerHeight },
      url: window.location.href,
    })

    // ── Auto-Fix Engines ──────────────────────────────────────────────────
    const cleanupNavbarFix = autoFixNavbar()       // register event listener first
    const cleanupNavbarDetect = detectNavbarGlitch() // then start polling
    const cleanupAnimation = animationFix()         // reduced-motion + count audit

    // ── Click behaviour tracking ──────────────────────────────────────────
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const id = target.id || target.closest('[id]')?.id || 'unknown'
      const tag = target.tagName.toLowerCase()

      if (tag === 'a' || tag === 'button' || target.closest('a, button')) {
        logDebug('CLICK_TRACK', `User clicked: ${tag}#${id}`, {
          tag,
          id,
          text: target.textContent?.slice(0, 50) || '',
          href: (target as HTMLAnchorElement).href || '',
        })
      }
    }

    // ── Long-task (render anomaly) observer ───────────────────────────────
    let observer: PerformanceObserver | null = null
    try {
      observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 100) {
            logDebug('RENDER_ANOMALY', `Long task detected: ${entry.duration.toFixed(0)}ms`, {
              duration: entry.duration,
              name: entry.name,
              startTime: entry.startTime,
            })
          }
        }
      })
      observer.observe({ type: 'longtask', buffered: true })
    } catch {
      // longtask observer not supported in all browsers
    }

    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('click', handleClick)
      observer?.disconnect()
      cleanupNavbarFix()
      cleanupNavbarDetect()
      cleanupAnimation()
    }
  }, [])

  return <>{children}</>
}
