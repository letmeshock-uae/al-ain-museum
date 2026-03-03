import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from './Environment'
import { CameraRig } from './CameraRig'
import { POIMarker } from './POIMarker'
import { ArtifactModel } from './ArtifactModel'
import { Particles } from './Particles'
import { artifacts } from '@/data/artifacts'
import { SCENE } from '@/utils/constants'

interface MuseumCanvasProps {
  showPOIs: boolean
}

export function MuseumCanvas({ showPOIs }: MuseumCanvasProps) {
  return (
    <div className="fixed inset-0 z-0" style={{ touchAction: 'none' }}>
      <Canvas
        camera={{ position: SCENE.cameraPosition, fov: SCENE.cameraFov }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <Environment />
          <CameraRig />
          <Particles />

          {/* Artifact models (on pedestals) */}
          {artifacts.map((artifact) => (
            <group key={artifact.id}>
              {/* Simple pedestal */}
              <mesh position={[artifact.position[0], 0.4, artifact.position[2]]}>
                <cylinderGeometry args={[0.5, 0.6, 0.8, 8]} />
                <meshStandardMaterial color="#A08060" roughness={0.7} />
              </mesh>
              <ArtifactModel artifact={artifact} />
            </group>
          ))}

          {/* POI markers */}
          {artifacts.map((artifact, i) => (
            <POIMarker
              key={artifact.id}
              artifact={artifact}
              visible={showPOIs}
              delay={i * 400 + 1000}
            />
          ))}
        </Suspense>
      </Canvas>
    </div>
  )
}
