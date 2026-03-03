import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useGameStore } from '@/stores/useGameStore'
import { AvatarSprite } from '@/components/avatar/AvatarSprite'
import { SpeechBubble } from '@/components/avatar/SpeechBubble'
import { Button } from '@/components/ui/Button'
import { LanguageSelector } from '@/components/ui/LanguageSelector'
import { useAudio } from '@/hooks/useAudio'

export function WelcomeScreen() {
  const { t } = useTranslation()
  const { setScreen, setLoading } = useGameStore()
  const { playClick } = useAudio()
  const [phase, setPhase] = useState<'loading' | 'greeting' | 'ready'>('loading')
  const [messageIndex, setMessageIndex] = useState(0)

  const messages = [
    t('welcome.greeting'),
    t('welcome.subtitle'),
    t('welcome.letsGo'),
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase('greeting')
      setLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [setLoading])

  const handleMessageComplete = () => {
    if (messageIndex < messages.length - 1) {
      setTimeout(() => setMessageIndex((i) => i + 1), 500)
    } else {
      setPhase('ready')
    }
  }

  const handleStart = () => {
    playClick()
    setScreen('explorer')
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center bg-gradient-to-b from-[#87CEEB] via-desert-sand to-desert-dark overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[15%] w-32 h-32 rounded-full bg-gold/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-[30%]">
          <svg viewBox="0 0 400 100" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0 40 Q100 10 200 40 Q300 70 400 30 L400 100 L0 100 Z" fill="#C4A265" opacity="0.5" />
            <path d="M0 60 Q80 30 180 55 Q280 80 400 50 L400 100 L0 100 Z" fill="#B8860B" opacity="0.3" />
          </svg>
        </div>
      </div>

      {/* Language selector — top right with safe-area */}
      <div className="absolute top-5 right-5 z-10 safe-top">
        <LanguageSelector />
      </div>

      {/* Spacer top */}
      <div className="flex-[2]" />

      {/* Main content — consistent 20px page gutter */}
      <div className="relative z-10 flex flex-col items-center gap-5 px-5 max-w-[340px] w-full mx-auto">
        {/* Museum title */}
        <div className="text-center">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-night-blue leading-tight">
            🏛️ Al Ain Museum
          </h1>
          <p className="font-display text-sm sm:text-base text-night-blue/50 mt-1 tracking-wide uppercase">
            Quest Explorer
          </p>
        </div>

        {/* Avatar */}
        <div className="animate-float">
          <AvatarSprite size="lg" />
        </div>

        {/* Loading state */}
        {phase === 'loading' && (
          <div className="screen-enter flex flex-col items-center gap-3">
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2.5 h-2.5 rounded-full bg-sunset-orange animate-bounce"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
            <p className="text-night-blue/50 font-body text-sm">
              {t('welcome.loading')}
            </p>
          </div>
        )}

        {/* Greeting messages */}
        {phase !== 'loading' && (
          <div className="w-full screen-enter">
            <SpeechBubble
              key={messageIndex}
              text={messages[messageIndex]}
              animate={true}
              onComplete={handleMessageComplete}
            />
          </div>
        )}

        {/* Start button */}
        {phase === 'ready' && (
          <div className="screen-enter w-full">
            <Button
              onClick={handleStart}
              variant="primary"
              size="lg"
              className="w-full text-lg"
            >
              {t('welcome.startQuest')} ✨
            </Button>
          </div>
        )}
      </div>

      {/* Spacer bottom */}
      <div className="flex-[3]" />
    </div>
  )
}
