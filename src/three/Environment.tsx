import { useRef } from 'react'
import { Sky, Plane } from '@react-three/drei'
import * as THREE from 'three'
import { SCENE, COLORS } from '@/utils/constants'

export function Environment() {
  const groundRef = useRef<THREE.Mesh>(null)

  return (
    <>
      {/* Sky */}
      <Sky
        distance={450000}
        sunPosition={SCENE.sunPosition}
        inclination={0.5}
        azimuth={0.25}
        turbidity={8}
        rayleigh={2}
      />

      {/* Fog */}
      <fog attach="fog" args={[COLORS.desertSand, SCENE.fogNear, SCENE.fogFar]} />

      {/* Ambient light */}
      <ambientLight intensity={0.6} color="#FFF0D4" />

      {/* Sun directional light */}
      <directionalLight
        position={SCENE.sunPosition}
        intensity={1.5}
        color="#FFE4B5"
      />

      {/* Ground */}
      <Plane
        ref={groundRef}
        args={[SCENE.groundSize, SCENE.groundSize]}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          color="#D4A960"
          roughness={0.95}
          metalness={0}
        />
      </Plane>

      {/* Distant dunes (simple geometry) */}
      <mesh position={[-15, 1.5, -18]} rotation={[0, 0.3, 0]}>
        <sphereGeometry args={[8, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#C4A265" roughness={0.9} />
      </mesh>
      <mesh position={[12, 1, -20]} rotation={[0, -0.5, 0]}>
        <sphereGeometry args={[6, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#B89550" roughness={0.9} />
      </mesh>
      <mesh position={[20, 1.8, -15]} rotation={[0, 0.8, 0]}>
        <sphereGeometry args={[10, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#C9AD70" roughness={0.9} />
      </mesh>

      {/* Ancient ruins silhouettes */}
      {/* Pillar 1 */}
      <mesh position={[-8, 2, -8]}>
        <cylinderGeometry args={[0.3, 0.4, 4, 8]} />
        <meshStandardMaterial color="#A08060" roughness={0.8} />
      </mesh>
      {/* Pillar 2 */}
      <mesh position={[-6.5, 1.5, -9]}>
        <cylinderGeometry args={[0.25, 0.35, 3, 8]} />
        <meshStandardMaterial color="#9B7B5B" roughness={0.8} />
      </mesh>
      {/* Broken wall */}
      <mesh position={[7, 1, -7]} rotation={[0, 0.5, 0.05]}>
        <boxGeometry args={[3, 2, 0.4]} />
        <meshStandardMaterial color="#A08060" roughness={0.85} />
      </mesh>
      {/* Stone arch base */}
      <mesh position={[0, 1.5, -10]}>
        <boxGeometry args={[1, 3, 0.6]} />
        <meshStandardMaterial color="#9B7B5B" roughness={0.85} />
      </mesh>
      <mesh position={[3, 1.5, -10]}>
        <boxGeometry args={[1, 3, 0.6]} />
        <meshStandardMaterial color="#9B7B5B" roughness={0.85} />
      </mesh>
      <mesh position={[1.5, 3.2, -10]}>
        <boxGeometry args={[4.5, 0.5, 0.7]} />
        <meshStandardMaterial color="#A08060" roughness={0.85} />
      </mesh>

      {/* Small rocks scattered */}
      {[
        [-2, 0.15, 2],
        [5, 0.1, -1],
        [-6, 0.12, 5],
        [1, 0.08, 6],
        [8, 0.15, 3],
        [-5, 0.1, -5],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <dodecahedronGeometry args={[0.15 + Math.random() * 0.15, 0]} />
          <meshStandardMaterial color="#8B7355" roughness={0.9} />
        </mesh>
      ))}
    </>
  )
}
