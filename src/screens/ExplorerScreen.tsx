import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { MuseumCanvas } from '@/three/MuseumCanvas'
import { HUD } from '@/components/layout/HUD'
import { AvatarPanel } from '@/components/avatar/AvatarPanel'

export function ExplorerScreen() {
  const { t } = useTranslation()
  const [showPOIs, setShowPOIs] = useState(false)
  const [avatarMessage, setAvatarMessage] = useState('')

  useEffect(() => {
    // Show intro message
    setAvatarMessage(t('explorer.avatarIntro'))

    // Show POIs after a delay
    const timer = setTimeout(() => {
      setShowPOIs(true)
    }, 1500)

    return () => clearTimeout(timer)
  }, [t])

  return (
    <div className="fixed inset-0 screen-enter">
      {/* 3D Scene */}
      <MuseumCanvas showPOIs={showPOIs} />

      {/* HUD overlay */}
      <HUD />

      {/* Avatar panel */}
      {avatarMessage && (
        <AvatarPanel
          message={avatarMessage}
          animate={true}
          position="fixed"
        />
      )}

      {/* Hint at bottom */}
      {showPOIs && (
        <div className="fixed bottom-28 left-1/2 -translate-x-1/2 z-10 screen-enter">
          <div className="bg-white/80 backdrop-blur-sm px-5 py-2.5 rounded-full text-sm font-bold text-night-blue/60 shadow-lg animate-pulse">
            {t('explorer.tapToExplore')}
          </div>
        </div>
      )}
    </div>
  )
}
