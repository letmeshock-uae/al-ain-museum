import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

export function CameraRig() {
  return (
    <OrbitControls
      enableDamping
      dampingFactor={0.08}
      enablePan={false}
      enableZoom={false}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.2}
      rotateSpeed={0.5}
      touches={{ ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE }}
    />
  )
}
