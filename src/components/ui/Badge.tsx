import { useTranslation } from 'react-i18next'

export function Badge() {
  const { t } = useTranslation()

  return (
    <div className="badge-animate flex flex-col items-center">
      <div className="relative">
        {/* Badge circle */}
        <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-gold via-yellow-400 to-amber-600 flex items-center justify-center shadow-2xl ring-4 ring-gold/30">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-amber-100 to-gold flex flex-col items-center justify-center">
            <span className="text-3xl sm:text-4xl mb-1">🏛️</span>
            <span className="font-display font-bold text-xs sm:text-sm text-amber-900 text-center leading-tight px-2">
              {t('reward.title')}
            </span>
          </div>
        </div>
        {/* Sparkle decorations */}
        <span className="absolute -top-2 -right-2 text-2xl animate-bounce">⭐</span>
        <span className="absolute -bottom-1 -left-3 text-xl animate-bounce" style={{ animationDelay: '200ms' }}>✨</span>
        <span className="absolute top-0 -left-4 text-lg animate-bounce" style={{ animationDelay: '400ms' }}>🌟</span>
      </div>
    </div>
  )
}
