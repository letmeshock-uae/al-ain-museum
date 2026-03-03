import { useCallback } from 'react'
import { useAudioStore } from '@/stores/useAudioStore'
import { useGameStore } from '@/stores/useGameStore'

export function useSpeech() {
  const { isMuted, setSpeaking } = useAudioStore()
  const { language } = useGameStore()

  const speak = useCallback(
    (text: string) => {
      if (isMuted || !('speechSynthesis' in window)) return

      const synth = window.speechSynthesis
      synth.cancel()

      const utter = new SpeechSynthesisUtterance(text)
      utter.lang = language === 'ar' ? 'ar-SA' : 'en-US'
      utter.rate = 1.0
      utter.pitch = 1.2

      const voices = synth.getVoices()
      const langPrefix = language === 'ar' ? 'ar' : 'en'
      const voice = voices.find((v) => v.lang.startsWith(langPrefix))
      if (voice) utter.voice = voice

      utter.onstart = () => setSpeaking(true)
      utter.onend = () => setSpeaking(false)
      utter.onerror = () => setSpeaking(false)

      synth.speak(utter)
    },
    [isMuted, language, setSpeaking]
  )

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      setSpeaking(false)
    }
  }, [setSpeaking])

  return { speak, stop }
}
