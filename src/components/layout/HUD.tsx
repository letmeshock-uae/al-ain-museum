import type { ReactNode } from 'react'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { AudioToggle } from '@/components/ui/AudioToggle'
import { MiniMap } from '@/components/ui/MiniMap'

interface HUDProps {
  children?: ReactNode
}

export function HUD({ children }: HUDProps) {
  return (
    <div className="fixed inset-0 z-20 pointer-events-none">
      {/* Top bar */}
      <div className="absolute top-5 left-5 right-5 flex items-start justify-between gap-3 pointer-events-auto safe-top">
        <div className="flex-1 max-w-[200px]">
          <ProgressBar />
        </div>
        <div className="flex items-center gap-2.5">
          <AudioToggle />
          <MiniMap />
        </div>
      </div>

      {/* Children (avatar panel etc) */}
      <div className="pointer-events-auto">
        {children}
      </div>
    </div>
  )
}
