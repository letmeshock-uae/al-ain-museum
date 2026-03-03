import { create } from 'zustand'

interface AudioStore {
  isMuted: boolean
  toggleMute: () => void
  isSpeaking: boolean
  setSpeaking: (v: boolean) => void
}

export const useAudioStore = create<AudioStore>((set) => ({
  isMuted: false,
  toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),
  isSpeaking: false,
  setSpeaking: (isSpeaking) => set({ isSpeaking }),
}))
