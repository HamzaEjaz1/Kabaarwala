import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { useRef } from 'react'

export default function TiltCard3D({ children, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 })

  function onMove(e) {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    rotateX.set(py * -14)
    rotateY.set(px * 14)
    x.set(px * 100)
    y.set(py * 100)
  }

  function onLeave() {
    rotateX.set(0)
    rotateY.set(0)
    x.set(0)
    y.set(0)
  }

  const glare = useMotionTemplate`radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.45), transparent 55%)`

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 900,
      }}
      className={`relative ${className}`}
      whileHover={{ z: 20 }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition group-hover:opacity-100"
        style={{ background: glare }}
      />
      <div style={{ transform: 'translateZ(24px)' }}>{children}</div>
    </motion.div>
  )
}