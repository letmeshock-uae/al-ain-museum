import { useState } from 'react'
import { AvatarSprite } from './AvatarSprite'
import { SpeechBubble } from './SpeechBubble'

interface AvatarPanelProps {
  message: string
  animate?: boolean
  onMessageComplete?: () => void
  position?: 'fixed' | 'inline'
}

export function AvatarPanel({
  message,
  animate = true,
  onMessageComplete,
  position = 'fixed',
}: AvatarPanelProps) {
  const [collapsed, setCollapsed] = useState(false)

  if (position === 'inline') {
    return (
      <div className="flex items-start gap-3">
        <AvatarSprite size="sm" className="mt-1" />
        <div className="flex-1 min-w-0">
          <SpeechBubble text={message} animate={animate} onComplete={onMessageComplete} />
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-5 left-5 right-5 z-30 flex items-end gap-3 screen-enter safe-bottom">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex-shrink-0 cursor-pointer"
      >
        <AvatarSprite size="md" className={`transition-transform ${collapsed ? 'scale-90 opacity-70' : 'animate-float'}`} />
      </button>

      {!collapsed && (
        <div className="flex-1 min-w-0 mb-2">
          <SpeechBubble text={message} animate={animate} onComplete={onMessageComplete} />
        </div>
      )}
    </div>
  )
}
