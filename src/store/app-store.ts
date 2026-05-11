import { create } from 'zustand'

export type Section = 'roadmap' | 'study' | 'visual' | 'assessment' | 'settings'
export type SubSection = string

export interface ProgressData {
  readTopics: string[]
  quizScores: { date: string; score: number; total: number; category: string }[]
  completedSimulations: string[]
  bookmarks: string[]
  completedChecklists: Record<string, boolean[]>
}

export interface AppSettings {
  theme: 'light' | 'dark'
  fontSize: 'small' | 'medium' | 'large'
  accentColor: 'navy' | 'teal' | 'red'
  highContrast: boolean
  textToSpeech: boolean
}

interface AppState {
  // Navigation
  activeSection: Section
  activeSubSection: SubSection
  sidebarOpen: boolean
  setActiveSection: (section: Section) => void
  setActiveSubSection: (sub: SubSection) => void
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void

  // Progress
  progress: ProgressData
  markTopicRead: (topicId: string) => void
  addQuizScore: (score: number, total: number, category: string) => void
  addCompletedSimulation: (id: string) => void
  toggleBookmark: (term: string) => void
  updateChecklist: (sceneId: string, index: number, checked: boolean) => void

  // Settings
  settings: AppSettings
  updateSettings: (partial: Partial<AppSettings>) => void
  resetProgress: () => void
}

const defaultProgress: ProgressData = {
  readTopics: [],
  quizScores: [],
  completedSimulations: [],
  bookmarks: [],
  completedChecklists: {},
}

const defaultSettings: AppSettings = {
  theme: 'light',
  fontSize: 'medium',
  accentColor: 'navy',
  highContrast: false,
  textToSpeech: false,
}

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

function saveToStorage(key: string, value: unknown) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore
  }
}

export const useAppStore = create<AppState>((set, get) => ({
  activeSection: 'roadmap',
  activeSubSection: '',
  sidebarOpen: false,

  setActiveSection: (section) => {
    set({ activeSection: section, activeSubSection: '' })
  },
  setActiveSubSection: (sub) => {
    set({ activeSubSection: sub })
  },
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  progress: defaultProgress,
  markTopicRead: (topicId) => {
    const p = get().progress
    if (p.readTopics.includes(topicId)) return
    const updated = { ...p, readTopics: [...p.readTopics, topicId] }
    saveToStorage('ems-progress', updated)
    set({ progress: updated })
  },
  addQuizScore: (score, total, category) => {
    const p = get().progress
    const updated = {
      ...p,
      quizScores: [...p.quizScores, { date: new Date().toISOString(), score, total, category }],
    }
    saveToStorage('ems-progress', updated)
    set({ progress: updated })
  },
  addCompletedSimulation: (id) => {
    const p = get().progress
    if (p.completedSimulations.includes(id)) return
    const updated = { ...p, completedSimulations: [...p.completedSimulations, id] }
    saveToStorage('ems-progress', updated)
    set({ progress: updated })
  },
  toggleBookmark: (term) => {
    const p = get().progress
    const bookmarks = p.bookmarks.includes(term)
      ? p.bookmarks.filter((b) => b !== term)
      : [...p.bookmarks, term]
    const updated = { ...p, bookmarks }
    saveToStorage('ems-progress', updated)
    set({ progress: updated })
  },
  updateChecklist: (sceneId, index, checked) => {
    const p = get().progress
    const checks = [...(p.completedChecklists[sceneId] || [])]
    checks[index] = checked
    const updated = {
      ...p,
      completedChecklists: { ...p.completedChecklists, [sceneId]: checks },
    }
    saveToStorage('ems-progress', updated)
    set({ progress: updated })
  },

  settings: defaultSettings,
  updateSettings: (partial) => {
    const updated = { ...get().settings, ...partial }
    saveToStorage('ems-settings', updated)
    set({ settings: updated })
    // Apply theme
    if (partial.theme !== undefined) {
      document.documentElement.classList.toggle('dark', partial.theme === 'dark')
    }
    if (partial.fontSize !== undefined) {
      document.documentElement.setAttribute('data-font-size', partial.fontSize)
    }
  },
  resetProgress: () => {
    saveToStorage('ems-progress', defaultProgress)
    set({ progress: defaultProgress })
  },
}))

// Hydrate from localStorage on client
if (typeof window !== 'undefined') {
  const storedProgress = loadFromStorage<ProgressData>('ems-progress', defaultProgress)
  const storedSettings = loadFromStorage<AppSettings>('ems-settings', defaultSettings)

  useAppStore.setState({
    progress: storedProgress,
    settings: storedSettings,
  })

  // Apply initial theme
  if (storedSettings.theme === 'dark') {
    document.documentElement.classList.add('dark')
  }
  document.documentElement.setAttribute('data-font-size', storedSettings.fontSize)
}
