import { logDebug } from './logger'

export const initWebVitals = async () => {
  try {
    const { onCLS, onINP, onLCP, onFCP, onTTFB } = await import('web-vitals')

    onCLS((metric) => {
      if (metric.value > 0.1) {
        logDebug('LAYOUT_SHIFT', `High CLS detected: ${metric.value.toFixed(3)}`, {
          value: metric.value,
          rating: metric.rating,
          entries: metric.entries.map((e) => ({
            startTime: e.startTime,
            value: (e as unknown as { value: number }).value,
          })),
        })
      } else {
        logDebug('PERFORMANCE', `CLS: ${metric.value.toFixed(3)} (${metric.rating})`, {
          value: metric.value,
        })
      }
    })

    onINP((metric) => {
      logDebug('PERFORMANCE', `INP: ${metric.value}ms (${metric.rating})`, {
        value: metric.value,
        rating: metric.rating,
      })
    })

    onLCP((metric) => {
      logDebug('PERFORMANCE', `LCP: ${metric.value.toFixed(0)}ms (${metric.rating})`, {
        value: metric.value,
        rating: metric.rating,
      })
    })

    onFCP((metric) => {
      logDebug('PERFORMANCE', `FCP: ${metric.value.toFixed(0)}ms (${metric.rating})`, {
        value: metric.value,
        rating: metric.rating,
      })
    })

    onTTFB((metric) => {
      logDebug('PERFORMANCE', `TTFB: ${metric.value.toFixed(0)}ms (${metric.rating})`, {
        value: metric.value,
        rating: metric.rating,
      })
    })

    logDebug('INFO', 'Web Vitals monitoring initialized', {})
  } catch (err) {
    logDebug('ERROR', 'Failed to initialize Web Vitals', { error: String(err) })
  }
}
