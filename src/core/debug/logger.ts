import { useDebugStore } from './debugStore'

type LogType =
  | 'SCROLL_GLITCH'
  | 'LAYOUT_SHIFT'
  | 'RENDER_ANOMALY'
  | 'CLICK_TRACK'
  | 'PERFORMANCE'
  | 'NAVBAR_GLITCH'
  | 'ERROR'
  | 'INFO'

export const logDebug = (
  type: LogType,
  message: string,
  data: Record<string, unknown> = {}
) => {
  const { addLog, isEnabled } = useDebugStore.getState()

  if (!isEnabled) return

  addLog({ type, message, data })

  const styles: Record<string, string> = {
    SCROLL_GLITCH: 'color: #F59E0B; font-weight: bold',
    LAYOUT_SHIFT: 'color: #EF4444; font-weight: bold',
    RENDER_ANOMALY: 'color: #8B5CF6; font-weight: bold',
    CLICK_TRACK: 'color: #3B82F6; font-weight: bold',
    PERFORMANCE: 'color: #10B981; font-weight: bold',
    NAVBAR_GLITCH: 'color: #F97316; font-weight: bold',
    ERROR: 'color: #DC2626; font-weight: bold',
    INFO: 'color: #6B7280; font-weight: bold',
  }

  console.log(
    `%c[DEBUG][${type}]%c ${message}`,
    styles[type] || '',
    'color: inherit',
    data
  )
}
