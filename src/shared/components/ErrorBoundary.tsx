'use client'

import React from 'react'

interface Props {
  children: React.ReactNode
  /** Optional custom fallback UI */
  fallback?: React.ReactNode
}

interface State {
  hasError: boolean
  errorMessage: string
}

/**
 * Production-grade Error Boundary.
 *
 * • Catches render-phase errors in the component tree below it.
 * • Sends the error to the /api/debug endpoint for server-side logging.
 * • Renders a polished fallback UI instead of a blank screen.
 * • Provides a one-click "Try Again" recovery.
 */
export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, errorMessage: '' }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[UI_ERROR]', error, info)

    // Non-blocking fire-and-forget to the debug API
    if (typeof window !== 'undefined') {
      fetch('/api/debug', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'ERROR',
          message: error.message,
          data: {
            stack: error.stack?.slice(0, 500),
            componentStack: info.componentStack?.slice(0, 300),
          },
          timestamp: Date.now(),
        }),
      }).catch(() => {
        // Swallow network errors — we're already in an error state
      })
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback

      return (
        <div
          role="alert"
          aria-live="assertive"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '40vh',
            padding: '2.5rem',
            gap: '1rem',
            background: 'linear-gradient(135deg, #1a0a0a 0%, #2d0f0f 100%)',
            border: '1px solid rgba(239,68,68,0.3)',
            borderRadius: '1rem',
            margin: '2rem auto',
            maxWidth: '560px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '2.5rem' }}>⚠️</div>
          <h2
            style={{
              color: '#fca5a5',
              fontFamily: 'system-ui, sans-serif',
              fontSize: '1.25rem',
              fontWeight: 700,
              margin: 0,
            }}
          >
            UI Error Detected
          </h2>
          {this.state.errorMessage && (
            <code
              style={{
                color: '#ef4444',
                fontSize: '0.8rem',
                padding: '0.5rem 1rem',
                background: 'rgba(239,68,68,0.1)',
                borderRadius: '0.5rem',
                maxWidth: '100%',
                overflowX: 'auto',
                display: 'block',
              }}
            >
              {this.state.errorMessage}
            </code>
          )}
          <p style={{ color: '#9ca3af', fontSize: '0.875rem', margin: 0 }}>
            The auto-fix system has logged this issue. You can try refreshing or clicking below.
          </p>
          <button
            onClick={this.handleReset}
            style={{
              marginTop: '0.5rem',
              padding: '0.625rem 1.5rem',
              background: 'linear-gradient(90deg, #dc2626, #b91c1c)',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.875rem',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = '0.8')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = '1')}
          >
            🔄 Try Again
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
