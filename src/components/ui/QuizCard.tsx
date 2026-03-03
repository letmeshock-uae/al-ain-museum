import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useArtifactStore } from '@/stores/useArtifactStore'
import { useGameStore } from '@/stores/useGameStore'
import { Button } from './Button'
import type { ArtifactData } from '@/data/artifacts'

interface QuizCardProps {
  artifact: ArtifactData
}

export function QuizCard({ artifact }: QuizCardProps) {
  const { t } = useTranslation()
  const { answerQuiz, isQuizAnswered, quizAnswers, quizResults } = useArtifactStore()
  const { discoverArtifact, setScreen } = useGameStore()
  const [showDescription, setShowDescription] = useState(false)
  const [justAnswered, setJustAnswered] = useState<boolean | null>(null)

  const answered = isQuizAnswered(artifact.id)
  const selectedAnswer = quizAnswers[artifact.id]
  const wasCorrect = quizResults[artifact.id]

  const options = t(`${artifact.quizKey}.options`, { returnObjects: true }) as string[]
  const question = t(`${artifact.quizKey}.question`)

  const handleAnswer = (index: number) => {
    if (answered) return
    const correct = answerQuiz(artifact.id, index, artifact.correctIndex)
    setJustAnswered(correct)
    discoverArtifact(artifact.id)
  }

  const handleBack = () => {
    setScreen('explorer')
  }

  if (showDescription) {
    return (
      <div className="screen-enter space-y-4">
        <h3 className="font-display font-bold text-lg text-night-blue">
          {t(artifact.nameKey)}
        </h3>
        <p className="text-night-blue/80 leading-relaxed">
          {t(artifact.descriptionKey)}
        </p>
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" size="md" onClick={() => setShowDescription(false)}>
            {t('common.back')}
          </Button>
          <Button variant="primary" size="md" onClick={handleBack}>
            {t('quiz.backToExplore')}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="screen-enter space-y-3">
      <h3 className="font-display font-bold text-base text-night-blue leading-snug">
        {question}
      </h3>

      <div className="space-y-2.5">
        {options.map((option, i) => {
          let variant: 'ghost' | 'correct' | 'incorrect' = 'ghost'
          if (answered) {
            if (i === artifact.correctIndex) variant = 'correct'
            else if (i === selectedAnswer) variant = 'incorrect'
          }

          return (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={answered}
              className={`quiz-option w-full text-left rtl:text-right px-4 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer
                ${!answered
                  ? 'bg-desert-light/60 text-night-blue hover:bg-desert-light active:scale-[0.97] border border-transparent hover:border-oasis-blue/20'
                  : i === artifact.correctIndex
                    ? 'bg-correct/15 text-correct border border-correct/40'
                    : i === selectedAnswer
                      ? 'bg-incorrect/15 text-incorrect border border-incorrect/40'
                      : 'bg-white/30 text-night-blue/30 border border-transparent'
                }
                disabled:cursor-default
              `}
            >
              <span className="inline-flex items-center gap-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                  ${!answered
                    ? 'bg-desert-sand/80 text-night-blue/70'
                    : i === artifact.correctIndex
                      ? 'bg-correct text-white'
                      : i === selectedAnswer
                        ? 'bg-incorrect text-white'
                        : 'bg-gray-200 text-gray-400'
                  }
                `}>
                  {answered && i === artifact.correctIndex ? '✓' : String.fromCharCode(65 + i)}
                </span>
                {option}
              </span>
            </button>
          )
        })}
      </div>

      {answered && (
        <div className="screen-enter space-y-3 pt-1">
          <p className={`font-bold text-center text-base ${wasCorrect ? 'text-correct' : 'text-incorrect'}`}>
            {wasCorrect
              ? t('quiz.correct')
              : t('quiz.incorrect', { answer: options[artifact.correctIndex] })}
          </p>
          {justAnswered !== null && wasCorrect && (
            <div className="flex justify-center gap-1.5 text-xl">
              {['⭐', '🌟', '✨'].map((e, i) => (
                <span key={i} className="animate-bounce" style={{ animationDelay: `${i * 100}ms` }}>{e}</span>
              ))}
            </div>
          )}
          <div className="flex gap-2.5 justify-center pt-1">
            <Button variant="secondary" size="md" onClick={() => setShowDescription(true)}>
              {t('quiz.learnMore')}
            </Button>
            <Button variant="primary" size="md" onClick={handleBack}>
              {t('quiz.nextSurprise')}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
