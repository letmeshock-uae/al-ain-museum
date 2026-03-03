import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { useGameStore } from '@/stores/useGameStore'
import { useTranslation } from 'react-i18next'
import type { ArtifactData } from '@/data/artifacts'

interface POIMarkerProps {
  artifact: ArtifactData
  visible: boolean
  delay?: number
}

export function POIMarker({ artifact, visible, delay = 0 }: POIMarkerProps) {
  const groupRef = useRef<THREE.Group>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const { selectArtifact, discoveredArtifacts } = useGameStore()
  const { t } = useTranslation()
  const [appeared, setAppeared] = useState(false)
  const [hovered, setHovered] = useState(false)
  const discovered = discoveredArtifacts.includes(artifact.id)

  useFrame((state) => {
    if (!groupRef.current) return

    // Appear animation with delay
    if (visible && !appeared) {
      const elapsed = state.clock.getElapsedTime() * 1000
      if (elapsed > delay) setAppeared(true)
    }

    if (!appeared) {
      groupRef.current.scale.setScalar(0)
      return
    }

    // Scale in
    const targetScale = hovered ? 1.2 : 1
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)

    // Bobbing
    const y = artifact.position[1] + 0.8 + Math.sin(state.clock.elapsedTime * 2 + delay / 200) * 0.15
    groupRef.current.position.y = y

    // Ring rotation
    if (ringRef.current) {
      ringRef.current.rotation.y += 0.02
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.1
    }
  })

  const handleClick = () => {
    if (!discovered) {
      selectArtifact(artifact.id)
    }
  }

  const color = discovered ? '#2ECC71' : artifact.color

  return (
    <group
      ref={groupRef}
      position={[artifact.position[0], artifact.position[1] + 0.8, artifact.position[2]]}
      onClick={handleClick}
      onPointerEnter={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
      onPointerLeave={() => { setHovered(false); document.body.style.cursor = 'default' }}
    >
      {/* Glowing sphere */}
      <mesh>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.9} />
      </mesh>

      {/* Pulsing outer ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[0.4, 0.04, 8, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} />
      </mesh>

      {/* Outer glow */}
      <mesh>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} />
      </mesh>

      {/* Label */}
      <Html
        position={[0, 0.7, 0]}
        center
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        <div className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-bold shadow-lg ${
          discovered
            ? 'bg-correct text-white'
            : 'bg-white/90 text-night-blue'
        }`}>
          {discovered ? '✓' : t(artifact.nameKey)}
        </div>
      </Html>

      {/* Beam to ground */}
      <mesh position={[0, -artifact.position[1] / 2 - 0.4, 0]}>
        <cylinderGeometry args={[0.02, 0.02, artifact.position[1], 4]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </mesh>
    </group>
  )
}
