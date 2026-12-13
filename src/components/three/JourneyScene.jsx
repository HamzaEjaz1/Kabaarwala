import { Html, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'
import { JOURNEY_STAGES } from './scrapData'

function StageBlock({ index, active, position }) {
  const ref = useRef(null)
  useFrame((_, dt) => {
    if (!ref.current) return
    const targetY = active ? 0.35 : 0
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetY, dt * 6)
    const targetScale = active ? 1.12 : 0.92
    const s = THREE.MathUtils.lerp(ref.current.scale.x, targetScale, dt * 6)
    ref.current.scale.setScalar(s)
  })

  const stage = JOURNEY_STAGES[index]

  return (
    <group ref={ref} position={position}>
      <RoundedBox args={[1.35, 0.45, 1.35]} radius={0.1} smoothness={4}>
        <meshStandardMaterial
          color={stage.color}
          emissive={stage.color}
          emissiveIntensity={active ? 0.35 : 0.08}
          metalness={0.3}
          roughness={0.4}
        />
      </RoundedBox>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
        <meshStandardMaterial color="#86efac" emissive="#22c55e" emissiveIntensity={active ? 0.5 : 0.1} />
      </mesh>
      <Html position={[0, 1.05, 0]} center distanceFactor={5.5} style={{ pointerEvents: 'none', width: '140px' }}>
        <div
          className={`rounded-xl border px-2 py-1.5 text-center text-[10px] font-semibold leading-tight shadow-md sm:text-xs ${
            active ? 'border-kabaar-500 bg-kabaar-800 text-white' : 'border-kabaar-200 bg-white text-kabaar-900'
          }`}
        >
          <span className="font-display block text-sm">{index + 1}</span>
          {stage.title}
        </div>
      </Html>
    </group>
  )
}

function JourneyWorld({ step }) {
  const rig = useRef(null)
  const targetRot = useRef(0)

  useFrame((_, dt) => {
    targetRot.current = -step * (Math.PI / 6)
    if (rig.current) {
      rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, targetRot.current, dt * 4)
    }
  })

  const positions = [
    [-2.2, 0, 0],
    [0, 0, 0],
    [2.2, 0, 0],
  ]

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 0]}>
        <circleGeometry args={[4, 48]} />
        <meshStandardMaterial color="#dcfce7" metalness={0.1} roughness={0.9} />
      </mesh>
      <group ref={rig}>
        {positions.map((pos, i) => (
          <StageBlock key={i} index={i} active={step === i} position={pos} />
        ))}
      </group>
    </>
  )
}

export default function JourneyScene({ step = 0 }) {
  return (
    <div className="h-[280px] w-full overflow-hidden rounded-2xl border border-kabaar-200 bg-gradient-to-b from-white to-kabaar-50 sm:h-[300px]">
      <Canvas camera={{ position: [0, 2.8, 5.5], fov: 40 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <JourneyWorld step={step} />
        </Suspense>
      </Canvas>
    </div>
  )
}