import { useGameStore } from '@/stores/useGameStore'

export function LanguageSelector() {
  const { language, setLanguage } = useGameStore()

  return (
    <div className="flex items-center gap-2 bg-white/30 backdrop-blur-sm rounded-full p-1">
      <button
        onClick={() => setLanguage('en')}
        className={`px-4 py-2 rounded-full text-sm font-bold transition-all cursor-pointer ${
          language === 'en'
            ? 'bg-white text-night-blue shadow-md'
            : 'text-night-blue/60 hover:text-night-blue'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('ar')}
        className={`px-4 py-2 rounded-full text-sm font-bold transition-all cursor-pointer ${
          language === 'ar'
            ? 'bg-white text-night-blue shadow-md'
            : 'text-night-blue/60 hover:text-night-blue'
        }`}
      >
        عربي
      </button>
    </div>
  )
}
