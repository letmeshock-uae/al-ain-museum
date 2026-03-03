import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import * as THREE from 'three'
import type { ArtifactData } from '@/data/artifacts'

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

function RotatingArtifact({ artifact }: { artifact: ArtifactData }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y += 0.005
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05
  })

  const viewerScale = artifact.scale.map((s) => s * 2.5) as [number, number, number]

  return (
    <mesh ref={meshRef} scale={viewerScale}>
      <ArtifactGeometry artifact={artifact} />
      <meshStandardMaterial
        color={artifact.color}
        roughness={0.2}
        metalness={0.7}
        emissive={artifact.emissive}
        emissiveIntensity={0.15}
      />
    </mesh>
  )
}

interface ArtifactViewer3DProps {
  artifact: ArtifactData
}

export function ArtifactViewer3D({ artifact }: ArtifactViewer3DProps) {
  return (
    <div className="w-full aspect-square max-w-[220px] sm:max-w-[300px] mx-auto rounded-3xl overflow-hidden bg-gradient-to-b from-night-blue/80 to-night-blue/40 shadow-2xl ring-2 ring-white/10">
      <Canvas
        camera={{ position: [0, 0.5, 3], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 5, 2]} intensity={1.2} color="#FFE4B5" />
        <directionalLight position={[-3, 2, -2]} intensity={0.4} color="#4ECDC4" />
        <spotLight position={[0, 5, 0]} intensity={0.8} angle={0.5} penumbra={1} color="#FFD700" />

        <RotatingArtifact artifact={artifact} />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.1}
          rotateSpeed={0.5}
          autoRotate
          autoRotateSpeed={1}
        />

        <Environment preset="sunset" />
      </Canvas>
    </div>
  )
}
