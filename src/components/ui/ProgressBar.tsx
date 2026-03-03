import { useGameStore } from '@/stores/useGameStore'
import { useTranslation } from 'react-i18next'

export function ProgressBar() {
  const { discoveredArtifacts, totalArtifacts } = useGameStore()
  const { t } = useTranslation()
  const count = discoveredArtifacts.length
  const pct = (count / totalArtifacts) * 100

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-3 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
        <div
          className="h-full bg-sunset-orange rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-sm font-bold text-night-blue/80 whitespace-nowrap font-display">
        {t('explorer.artifactsFound', { count, total: totalArtifacts })}
      </span>
    </div>
  )
}
