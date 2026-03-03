import { useState, useRef, useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useGameStore } from '@/stores/useGameStore'
import { useArtifactStore } from '@/stores/useArtifactStore'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AvatarSprite } from '@/components/avatar/AvatarSprite'
import { SpeechBubble } from '@/components/avatar/SpeechBubble'
import { useCamera } from '@/hooks/useCamera'
import { useAudio } from '@/hooks/useAudio'
import { compositeSelfieBadge } from '@/utils/compositeImage'

export function RewardScreen() {
  const { t } = useTranslation()
  const { resetGame, totalArtifacts } = useGameStore()
  const { getScore, reset: resetArtifacts } = useArtifactStore()
  const { playComplete } = useAudio()
  const { startCamera, capture, isCapturing } = useCamera()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [composited, setComposited] = useState<string | null>(null)
  const [showCamera, setShowCamera] = useState(false)
  const score = getScore()

  useEffect(() => {
    playComplete()
  }, [playComplete])

  const handleSelfie = useCallback(async () => {
    setShowCamera(true)
    const stream = await startCamera()
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream
      videoRef.current.play()
    }
  }, [startCamera])

  const handleCapture = useCallback(async () => {
    if (videoRef.current) {
      const dataUrl = capture(videoRef.current)
      if (dataUrl) {
        const result = await compositeSelfieBadge(dataUrl)
        setComposited(result)
        setShowCamera(false)
      }
    }
  }, [capture])

  const handleShare = useCallback(async () => {
    const imageToShare = composited || undefined
    if (navigator.share) {
      try {
        const shareData: ShareData = {
          title: 'Time Explorer Badge - Al Ain Museum',
          text: `I explored ancient treasures at Al Ain Museum and scored ${score}/${totalArtifacts}! ${t('reward.hashtag')}`,
        }
        if (imageToShare) {
          const blob = await (await fetch(imageToShare)).blob()
          const file = new File([blob], 'time-explorer-badge.png', { type: 'image/png' })
          shareData.files = [file]
        }
        await navigator.share(shareData)
      } catch {
        // User cancelled share
      }
    } else if (composited) {
      const a = document.createElement('a')
      a.href = composited
      a.download = 'time-explorer-badge.png'
      a.click()
    }
  }, [composited, score, totalArtifacts, t])

  const handlePlayAgain = () => {
    resetGame()
    resetArtifacts()
  }

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#1A1A2E] via-[#16213E] to-[#0F3460] overflow-y-auto screen-enter">
      {/* Confetti background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-10%`,
              animation: `confetti-fall ${2 + Math.random() * 3}s linear ${Math.random() * 2}s infinite`,
            }}
          >
            {['⭐', '✨', '🌟', '💫', '🏛️'][i % 5]}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-full flex flex-col items-center px-5 py-6 safe-top safe-bottom">
        {/* Spacer top */}
        <div className="flex-1 min-h-4" />

        <div className="flex flex-col items-center gap-4 max-w-sm w-full">
          {/* Badge */}
          <Badge />

          {/* Avatar congrats */}
          <div className="flex items-start gap-3 w-full">
            <AvatarSprite size="sm" className="mt-1 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <SpeechBubble text={t('reward.congratulations')} animate={true} />
            </div>
          </div>

          {/* Score */}
          <p className="font-display text-lg text-gold font-bold text-center">
            {t('reward.score', { score, total: totalArtifacts })}
          </p>

          {/* Selfie section */}
          {showCamera && !composited && (
            <div className="w-full screen-enter">
              <div className="relative rounded-2xl overflow-hidden bg-black aspect-[4/3]">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  playsInline
                  muted
                  style={{ transform: 'scaleX(-1)' }}
                />
                <button
                  onClick={handleCapture}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-white border-4 border-sunset-orange flex items-center justify-center cursor-pointer active:scale-90 transition-transform"
                >
                  <div className="w-10 h-10 rounded-full bg-sunset-orange" />
                </button>
              </div>
            </div>
          )}

          {/* Composited result */}
          {composited && (
            <div className="w-full screen-enter">
              <img
                src={composited}
                alt="Your Time Explorer Badge"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col gap-3 w-full pt-1">
            {!showCamera && !composited && (
              <Button onClick={handleSelfie} variant="secondary" size="lg" className="w-full">
                📸 {t('reward.takeSelfie')}
              </Button>
            )}

            {(composited || !showCamera) && (
              <Button onClick={handleShare} variant="primary" size="lg" className="w-full">
                🔗 {t('reward.shareWithFriends')}
              </Button>
            )}

            <Button onClick={handlePlayAgain} variant="ghost" size="md" className="w-full text-white/60">
              🔄 {t('reward.playAgain')}
            </Button>
          </div>

          {/* Hashtag */}
          <p className="text-gold/40 text-xs font-body text-center tracking-wider">
            {t('reward.hashtag')}
          </p>
        </div>

        {/* Spacer bottom */}
        <div className="flex-1 min-h-4" />
      </div>
    </div>
  )
}
