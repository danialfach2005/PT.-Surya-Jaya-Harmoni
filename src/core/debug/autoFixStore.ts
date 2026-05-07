import { create } from 'zustand'

// ─── Types ────────────────────────────────────────────────────────────────────

export type IssueType =
  | 'NAVBAR_GLITCH'
  | 'SCROLL_GLITCH'
  | 'LAYOUT_SHIFT'
  | 'HYDRATION_MISMATCH'
  | 'ANIMATION_OVERLOAD'

export type IssueStatus = 'detected' | 'fixing' | 'resolved' | 'failed'

export interface UIIssue {
  id: string
  type: IssueType
  message: string
  data: Record<string, unknown>
  detectedAt: number
  resolvedAt?: number
  status: IssueStatus
  /** How many times this exact issue type has been seen */
  occurrences: number
}

interface AutoFixState {
  issues: UIIssue[]
  resolved: UIIssue[]
  /** Total auto-fixes applied this session */
  fixCount: number

  addIssue: (issue: Omit<UIIssue, 'id' | 'detectedAt' | 'status' | 'occurrences'>) => void
  resolveIssue: (id: string) => void
  failIssue: (id: string) => void
  clearResolved: () => void
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useAutoFixStore = create<AutoFixState>((set, get) => ({
  issues: [],
  resolved: [],
  fixCount: 0,

  addIssue: (issue) => {
    const existing = get().issues.find((i) => i.type === issue.type && i.status !== 'resolved')

    if (existing) {
      // Increment occurrences instead of duplicating
      set((state) => ({
        issues: state.issues.map((i) =>
          i.id === existing.id ? { ...i, occurrences: i.occurrences + 1 } : i
        ),
      }))
      return
    }

    const newIssue: UIIssue = {
      ...issue,
      id: `${issue.type}_${Date.now()}`,
      detectedAt: Date.now(),
      status: 'detected',
      occurrences: 1,
    }

    set((state) => ({
      issues: [...state.issues, newIssue],
    }))
  },

  resolveIssue: (id) => {
    const issue = get().issues.find((i) => i.id === id)
    if (!issue) return

    const resolved: UIIssue = { ...issue, status: 'resolved', resolvedAt: Date.now() }

    set((state) => ({
      issues: state.issues.filter((i) => i.id !== id),
      resolved: [...state.resolved.slice(-49), resolved], // keep last 50
      fixCount: state.fixCount + 1,
    }))
  },

  failIssue: (id) => {
    set((state) => ({
      issues: state.issues.map((i) => (i.id === id ? { ...i, status: 'failed' } : i)),
    }))
  },

  clearResolved: () => set({ resolved: [] }),
}))
