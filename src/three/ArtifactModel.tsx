import { useRef } from 'react'
import * as THREE from 'three'
import type { ArtifactData } from '@/data/artifacts'

interface ArtifactModelProps {
  artifact: ArtifactData
}

function ArtifactGeometry({ artifact }: { artifact: ArtifactData }) {
  switch (artifact.shape) {
    case 'cylinder':
      return <cylinderGeometry args={artifact.geometryArgs as [number, number, number, number]} />
    case 'box':
      return <boxGeometry args={artifact.geometryArgs as [number, number, number]} />
    case 'torus':
      return <torusGeometry args={artifact.geometryArgs as [number, number, number, number]} />
    case 'sphere':
      return <sphereGeometry args={artifact.geometryArgs as [number, number]} />
    default:
      return <boxGeometry args={[1, 1, 1]} />
  }
}

export function ArtifactModel({ artifact }: ArtifactModelProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  return (
    <mesh
      ref={meshRef}
      position={artifact.position}
      scale={artifact.scale}
    >
      <ArtifactGeometry artifact={artifact} />
      <meshStandardMaterial
        color={artifact.color}
        roughness={0.3}
        metalness={0.6}
        emissive={artifact.emissive}
        emissiveIntensity={0.1}
      />
    </mesh>
  )
}
