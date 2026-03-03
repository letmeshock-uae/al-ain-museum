import { Sparkles } from '@react-three/drei'

export function Particles() {
  return (
    <Sparkles
      count={40}
      scale={20}
      size={2}
      speed={0.3}
      color="#D4A960"
      opacity={0.3}
    />
  )
}
