import { create } from 'zustand'

interface DebugLog {
  type: string
  message: string
  data: Record<string, unknown>
  time: number
}

interface DebugState {
  logs: DebugLog[]
  isEnabled: boolean
  addLog: (log: Omit<DebugLog, 'time'>) => void
  clearLogs: () => void
  toggleDebug: () => void
}

export const useDebugStore = create<DebugState>((set) => ({
  logs: [],
  isEnabled: process.env.NODE_ENV === 'development',
  addLog: (log) =>
    set((state) => ({
      logs: [
        ...state.logs.slice(-99), // Keep last 100 logs
        { ...log, time: Date.now() },
      ],
    })),
  clearLogs: () => set({ logs: [] }),
  toggleDebug: () => set((state) => ({ isEnabled: !state.isEnabled })),
}))
