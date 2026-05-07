import { logDebug } from './logger'

export const sendLog = async (log: {
  type: string
  message: string
  data: Record<string, unknown>
}) => {
  try {
    await fetch('/api/debug', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...log, timestamp: Date.now() }),
    })
  } catch (err) {
    logDebug('ERROR', 'Failed to send debug log to server', { error: String(err) })
  }
}
