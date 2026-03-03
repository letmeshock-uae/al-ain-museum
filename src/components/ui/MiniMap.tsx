import { useGameStore } from '@/stores/useGameStore'
import { artifacts } from '@/data/artifacts'

export function MiniMap() {
  const { discoveredArtifacts } = useGameStore()

  return (
    <div className="w-20 h-20 rounded-2xl bg-night-blue/20 backdrop-blur-sm border border-white/20 p-2 relative overflow-hidden">
      {/* Center dot (player) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-oasis-blue shadow-sm shadow-oasis-blue/50 z-10" />

      {/* Artifact dots */}
      {artifacts.map((a) => {
        const discovered = discoveredArtifacts.includes(a.id)
        const x = ((a.position[0] + 6) / 12) * 100
        const y = ((a.position[2] + 6) / 12) * 100
        return (
          <div
            key={a.id}
            className={`absolute w-2 h-2 rounded-full transition-colors ${
              discovered ? 'bg-correct' : 'bg-sunset-orange animate-pulse'
            }`}
            style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
          />
        )
      })}

      {/* Grid lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-white" />
      </div>
    </div>
  )
}
