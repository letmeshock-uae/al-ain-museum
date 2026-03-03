import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost' | 'correct' | 'incorrect'
  size?: 'md' | 'lg'
  className?: string
  disabled?: boolean
}

const variants = {
  primary: 'bg-sunset-orange text-white shadow-lg hover:brightness-110',
  secondary: 'bg-oasis-blue text-white shadow-lg hover:brightness-110',
  ghost: 'bg-white/20 text-night-blue backdrop-blur-sm border border-white/30',
  correct: 'bg-correct text-white shadow-lg',
  incorrect: 'bg-incorrect text-white shadow-lg',
}

const sizes = {
  md: 'min-h-[48px] px-6 py-3 text-base',
  lg: 'min-h-[56px] px-8 py-4 text-lg',
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'lg',
  className = '',
  disabled = false,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        font-display font-bold rounded-[20px]
        transition-all duration-200 active:scale-95
        disabled:opacity-50 disabled:pointer-events-none
        cursor-pointer select-none
        ${variants[variant]} ${sizes[size]} ${className}
      `}
    >
      {children}
    </button>
  )
}
