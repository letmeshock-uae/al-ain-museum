import { useTranslation } from 'react-i18next'
import { useGameStore } from '@/stores/useGameStore'
import { artifacts } from '@/data/artifacts'
import { ArtifactViewer3D } from '@/three/ArtifactViewer3D'
import { QuizCard } from '@/components/ui/QuizCard'
import { Button } from '@/components/ui/Button'

export function ArtifactScreen() {
  const { t } = useTranslation()
  const { currentArtifactId, setScreen } = useGameStore()
  const artifact = artifacts.find((a) => a.id === currentArtifactId)

  if (!artifact) {
    return (
      <div className="fixed inset-0 z-50 bg-night-blue/90 flex items-center justify-center px-5">
        <Button onClick={() => setScreen('explorer')}>
          {t('quiz.backToExplore')}
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-night-blue/95 to-night-blue/80 backdrop-blur-md overflow-y-auto screen-enter">
      <div className="min-h-full flex flex-col items-center px-5 py-5 gap-4">
        {/* Header row: title + close */}
        <div className="w-full max-w-sm flex items-center justify-between safe-top">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
            {t(artifact.nameKey)}
          </h2>
          <button
            onClick={() => setScreen('explorer')}
            className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white/80 text-lg cursor-pointer hover:bg-white/25 transition-colors flex-shrink-0 ml-3"
          >
            ✕
          </button>
        </div>

        {/* 3D Viewer */}
        <ArtifactViewer3D artifact={artifact} />

        {/* Quiz section */}
        <div className="w-full max-w-sm bg-white/95 rounded-2xl p-5 shadow-2xl">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-full bg-sunset-orange/90 flex items-center justify-center flex-shrink-0">
              <span className="text-sm leading-none">🦊</span>
            </div>
            <p className="text-night-blue/50 text-xs font-body font-semibold uppercase tracking-wider">
              Fennec asks...
            </p>
          </div>
          <QuizCard artifact={artifact} />
        </div>
      </div>
    </div>
  )
}
