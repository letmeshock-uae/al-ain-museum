import { useEffect, type ReactNode } from 'react'
import { useGameStore } from '@/stores/useGameStore'
import { useTranslation } from 'react-i18next'

export function RTLProvider({ children }: { children: ReactNode }) {
  const { language, isRTL } = useGameStore()
  const { i18n } = useTranslation()

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = language
    i18n.changeLanguage(language)
  }, [language, isRTL, i18n])

  return <>{children}</>
}
