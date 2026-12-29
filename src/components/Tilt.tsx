import { useRef } from 'react'
import type { PointerEvent, ReactNode } from 'react'

type Props = { children: ReactNode; maxAngle?: number; className?: string }

export default function Tilt({ children, maxAngle = 8, className = '' }: Props) {
  const inner = useRef<HTMLDivElement>(null)

  // Style is written directly to avoid a React render on every pointer event
  function handleMove(event: PointerEvent<HTMLDivElement>) {
    // Touch is ignored so that the tilt does not interfere with scrolling
    if (event.pointerType !== 'mouse') return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    // Pointer position relative to the center, from -0.5 to 0.5 on each axis
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    inner.current!.style.transform = `rotateY(${x * 2 * maxAngle}deg) rotateX(${-y * 2 * maxAngle}deg)`
  }

  function reset() {
    inner.current!.style.transform = ''
  }

  return (
    // The outer element stays still, so its bounds are stable while tilting
    <div
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={`perspective-distant ${className}`}
    >
      <div ref={inner} className="transition-transform duration-250 ease-out">
        {children}
      </div>
    </div>
  )
}
