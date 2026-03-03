interface AvatarSpriteProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: 'w-10 h-10',
  md: 'w-14 h-14',
  lg: 'w-24 h-24',
}

export function AvatarSprite({ size = 'md', className = '' }: AvatarSpriteProps) {
  return (
    <div className={`${sizes[size]} ${className} relative flex-shrink-0`}>
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
        {/* Background circle */}
        <circle cx="50" cy="50" r="48" fill="#FFF8F0" stroke="#F4C67A" strokeWidth="2" />

        {/* Left ear */}
        <ellipse cx="30" cy="18" rx="12" ry="22" fill="#F4C67A" transform="rotate(-10 30 18)" />
        <ellipse cx="30" cy="18" rx="7" ry="17" fill="#FFB6C1" transform="rotate(-10 30 18)" />

        {/* Right ear */}
        <ellipse cx="70" cy="18" rx="12" ry="22" fill="#F4C67A" transform="rotate(10 70 18)" />
        <ellipse cx="70" cy="18" rx="7" ry="17" fill="#FFB6C1" transform="rotate(10 70 18)" />

        {/* Face */}
        <ellipse cx="50" cy="55" rx="30" ry="28" fill="#F4C67A" />

        {/* White face patch */}
        <ellipse cx="50" cy="60" rx="20" ry="20" fill="#FFF8F0" />

        {/* Eyes */}
        <circle cx="40" cy="50" r="4.5" fill="#2C1810" />
        <circle cx="60" cy="50" r="4.5" fill="#2C1810" />
        <circle cx="41.5" cy="48.5" r="1.5" fill="white" />
        <circle cx="61.5" cy="48.5" r="1.5" fill="white" />

        {/* Nose */}
        <ellipse cx="50" cy="60" rx="3.5" ry="2.5" fill="#2C1810" />

        {/* Mouth */}
        <path d="M44 64 Q50 70 56 64" stroke="#2C1810" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Cheeks */}
        <circle cx="34" cy="58" r="4" fill="#FFB6C1" opacity="0.4" />
        <circle cx="66" cy="58" r="4" fill="#FFB6C1" opacity="0.4" />
      </svg>
    </div>
  )
}
