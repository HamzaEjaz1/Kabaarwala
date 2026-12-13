import { Float, Html, OrbitControls, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { SCRAP_ORBIT_ITEMS } from './scrapData'

const RADIUS = 2.35

function CoreSphere() {
  const ref = useRef(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.25
  })
  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshStandardMaterial
          color="#22c55e"
          metalness={0.35}
          roughness={0.25}
          emissive="#14532d"
          emissiveIntensity={0.15}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.15, 0.04, 12, 64]} />
        <meshStandardMaterial color="#86efac" emissive="#4ade80" emissiveIntensity={0.4} />
      </mesh>
    </Float>
  )
}

function ScrapNode({ item, selected, onSelect, hovered, onHover }) {
  const ref = useRef(null)
  const mesh = useRef(null)
  const base = useMemo(() => {
    const x = Math.cos(item.angle) * RADIUS
    const z = Math.sin(item.angle) * RADIUS
    return new THREE.Vector3(x, 0.2, z)
  }, [item.angle])

  const lit = selected === item.id || hovered === item.id

  useFrame((state, dt) => {
    if (!ref.current || !mesh.current) return
    const t = state.clock.elapsedTime
    ref.current.position.y = base.y + Math.sin(t * 1.4 + item.angle) * 0.12
    ref.current.lookAt(0, ref.current.position.y, 0)
    const target = lit ? 1.18 : 1
    const s = THREE.MathUtils.lerp(mesh.current.scale.x, target, dt * 8)
    mesh.current.scale.setScalar(s)
  })

  return (
    <group ref={ref} position={base.toArray()}>
      <RoundedBox
        ref={mesh}
        args={[0.75, 0.75, 0.75]}
        radius={0.12}
        smoothness={4}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(item)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          onHover(item.id)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          onHover(null)
          document.body.style.cursor = 'default'
        }}
      >
        <meshStandardMaterial
          color={item.color}
          emissive={item.color}
          emissiveIntensity={lit ? 0.5 : 0.1}
          metalness={0.4}
          roughness={0.35}
        />
      </RoundedBox>
      <Html center distanceFactor={6} style={{ pointerEvents: 'none', userSelect: 'none' }}>
        <div
          className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold shadow-lg transition ${
            lit ? 'bg-kabaar-800 text-white' : 'bg-white/95 text-kabaar-900'
          }`}
        >
          {item.emoji} {item.title}
        </div>
      </Html>
    </group>
  )
}

function Scene({ selected, hovered, onSelect, onHover, spinBoost }) {
  const ring = useRef(null)
  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.y += dt * (0.12 + spinBoost * 0.25)
  })

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} />
      <directionalLight position={[-4, 2, -3]} intensity={0.35} color="#bbf7d0" />
      <CoreSphere />
      <group ref={ring}>
        {SCRAP_ORBIT_ITEMS.map((item) => (
          <ScrapNode
            key={item.id}
            item={item}
            selected={selected}
            hovered={hovered}
            onSelect={onSelect}
            onHover={onHover}
          />
        ))}
      </group>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI / 1.9}
        autoRotate
        autoRotateSpeed={0.35 + spinBoost * 0.8}
      />
    </>
  )
}

export default function ScrapOrbitScene({ selectedId, onSelectItem, spinBoost = 0 }) {
  const selected = selectedId ?? SCRAP_ORBIT_ITEMS[0].id
  const [hovered, setHovered] = useState(null)

  return (
    <div className="relative h-[300px] w-full overflow-hidden rounded-3xl border border-kabaar-200/80 bg-gradient-to-b from-kabaar-100/80 to-white shadow-2xl shadow-kabaar-900/10 sm:h-[360px]">
      <Canvas camera={{ position: [0, 1.8, 6.2], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <Scene
            selected={selected}
            hovered={hovered}
            onSelect={onSelectItem}
            onHover={setHovered}
            spinBoost={spinBoost}
          />
        </Suspense>
      </Canvas>
      <p className="pointer-events-none absolute bottom-3 left-0 right-0 text-center text-xs font-medium text-kabaar-700/80">
        Drag to spin · Click a block or chip below
      </p>
    </div>
  )
}