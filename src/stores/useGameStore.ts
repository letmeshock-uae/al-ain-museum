import { create } from 'zustand'

export type Screen = 'welcome' | 'explorer' | 'artifact' | 'reward'
export type Language = 'en' | 'ar'

interface GameStore {
  screen: Screen
  setScreen: (screen: Screen) => void
  language: Language
  setLanguage: (lang: Language) => void
  isRTL: boolean
  discoveredArtifacts: string[]
  currentArtifactId: string | null
  totalArtifacts: number
  isLoading: boolean
  setLoading: (v: boolean) => void
  discoverArtifact: (id: string) => void
  selectArtifact: (id: string) => void
  completeQuest: () => void
  resetGame: () => void
}

export const useGameStore = create<GameStore>((set, get) => ({
  screen: 'welcome',
  setScreen: (screen) => set({ screen }),
  language: 'en',
  setLanguage: (language) => set({ language, isRTL: language === 'ar' }),
  isRTL: false,
  discoveredArtifacts: [],
  currentArtifactId: null,
  totalArtifacts: 4,
  isLoading: true,
  setLoading: (isLoading) => set({ isLoading }),
  discoverArtifact: (id) => {
    const { discoveredArtifacts, totalArtifacts } = get()
    if (!discoveredArtifacts.includes(id)) {
      const updated = [...discoveredArtifacts, id]
      set({ discoveredArtifacts: updated })
      if (updated.length >= totalArtifacts) {
        setTimeout(() => set({ screen: 'reward' }), 1500)
      }
    }
  },
  selectArtifact: (id) => set({ currentArtifactId: id, screen: 'artifact' }),
  completeQuest: () => set({ screen: 'reward' }),
  resetGame: () =>
    set({
      screen: 'welcome',
      discoveredArtifacts: [],
      currentArtifactId: null,
      isLoading: true,
    }),
}))
