import type { PointerEvent, ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

const MAX_ANGLE = 8
const spring = { stiffness: 200, damping: 20 }

export default function Tilt({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion()
  // Pointer position relative to the center, from -0.5 to 0.5 on each axis
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [MAX_ANGLE, -MAX_ANGLE]), spring)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-MAX_ANGLE, MAX_ANGLE]), spring)

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    // Touch is ignored so that the tilt does not interfere with scrolling
    if (reducedMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left) / rect.width - 0.5)
    y.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    // The outer element stays still, so its bounds are stable while tilting
    <div onPointerMove={handleMove} onPointerLeave={reset} className="perspective-distant">
      <motion.div style={{ rotateX, rotateY }}>{children}</motion.div>
    </div>
  )
}
