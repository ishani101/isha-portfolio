import { Component, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Environment } from '@react-three/drei'

// If something inside fails (for example the reflection map can't be downloaded, or the
// browser has no WebGL), show `fallback` instead of letting the error blank the whole page.
class SafeBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error) { console.warn('3D orb:', error?.message || error) }
  render() { return this.state.failed ? this.props.fallback ?? null : this.props.children }
}

function OrbMesh() {
  return (
    <Float speed={1.4} rotationIntensity={0.45} floatIntensity={1.1}>
      <Sphere args={[1, 96, 96]} scale={1.55}>
        <MeshDistortMaterial
          color="#d5b2ee"
          roughness={0.18}
          metalness={0.55}
          distort={0.38}
          speed={2.2}
        />
      </Sphere>
    </Float>
  )
}

export default function Orb() {
  return (
    <div className="orb-canvas" aria-label="Abstract animated 3D lavender orb">
      <SafeBoundary fallback={null}>
        <Canvas camera={{ position: [0, 0, 4.5], fov: 42 }} dpr={[1, 1.6]}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[3, 4, 5]} intensity={3} color="#ffffff" />
          <pointLight position={[-3, -2, 2]} intensity={16} color="#f2a9c6" />
          <OrbMesh />
          {/* the "city" reflections are downloaded from another website; the orb still shows if that fails */}
          <SafeBoundary fallback={null}>
            <Suspense fallback={null}>
              <Environment preset="city" />
            </Suspense>
          </SafeBoundary>
        </Canvas>
      </SafeBoundary>
    </div>
  )
}
