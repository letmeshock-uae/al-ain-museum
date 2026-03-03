import { create } from 'zustand'

interface ArtifactStore {
  quizAnswers: Record<string, number | null>
  quizResults: Record<string, boolean>
  answerQuiz: (artifactId: string, selectedIndex: number, correctIndex: number) => boolean
  isQuizAnswered: (artifactId: string) => boolean
  getScore: () => number
  reset: () => void
}

export const useArtifactStore = create<ArtifactStore>((set, get) => ({
  quizAnswers: {},
  quizResults: {},
  answerQuiz: (artifactId, selectedIndex, correctIndex) => {
    const isCorrect = selectedIndex === correctIndex
    set((state) => ({
      quizAnswers: { ...state.quizAnswers, [artifactId]: selectedIndex },
      quizResults: { ...state.quizResults, [artifactId]: isCorrect },
    }))
    return isCorrect
  },
  isQuizAnswered: (artifactId) => get().quizAnswers[artifactId] !== undefined,
  getScore: () => Object.values(get().quizResults).filter(Boolean).length,
  reset: () => set({ quizAnswers: {}, quizResults: {} }),
}))
