import { useState, useEffect } from 'react'
import { TIMING } from '@/utils/constants'
import { useAudioStore } from '@/stores/useAudioStore'
import { useGameStore } from '@/stores/useGameStore'

interface SpeechBubbleProps {
  text: string
  animate?: boolean
  onComplete?: () => void
}

export function SpeechBubble({ text, animate = true, onComplete }: SpeechBubbleProps) {
  const [displayed, setDisplayed] = useState(animate ? '' : text)
  const [isTyping, setIsTyping] = useState(animate)
  const { isMuted } = useAudioStore()
  const { language } = useGameStore()

  useEffect(() => {
    if (!animate) {
      setDisplayed(text)
      setIsTyping(false)
      return
    }

    setDisplayed('')
    setIsTyping(true)
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
        setIsTyping(false)
        onComplete?.()
      }
    }, TIMING.typewriterSpeed)

    return () => clearInterval(interval)
  }, [text, animate, onComplete])

  // TTS
  useEffect(() => {
    if (isMuted || !animate) return
    if (!('speechSynthesis' in window)) return

    const synth = window.speechSynthesis
    synth.cancel()

    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = language === 'ar' ? 'ar-SA' : 'en-US'
    utter.rate = 1.0
    utter.pitch = 1.2

    // Try to find a good voice
    const voices = synth.getVoices()
    const langPrefix = language === 'ar' ? 'ar' : 'en'
    const matchVoice = voices.find((v) => v.lang.startsWith(langPrefix))
    if (matchVoice) utter.voice = matchVoice

    synth.speak(utter)

    return () => {
      synth.cancel()
    }
  }, [text, isMuted, animate, language])

  return (
    <div className="relative bg-cream rounded-2xl px-4 py-3 shadow-sm max-w-full">
      <p className={`text-night-blue font-body text-sm leading-relaxed ${isTyping ? 'cursor-blink' : ''}`}
         dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {displayed}
      </p>
      {/* Tail */}
      <div className="absolute -bottom-1.5 left-6 rtl:left-auto rtl:right-6 w-3 h-3 bg-cream rotate-45 rounded-sm" />
    </div>
  )
}
