import { useEffect, useRef } from 'react'

// Shadow length, as a fraction of the font size
const DEPTH = 0.034
// Resting direction, towards the bottom right
const REST = 0.75

export default function Hero() {
  const section = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  // The pointer acts as a light: the name casts a short solid shadow away from it.
  // Styles are written directly to avoid a React render on every frame.
  useEffect(() => {
    const area = section.current!
    const name = title.current!
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    const current = { x: REST, y: REST }
    const target = { x: REST, y: REST }
    let fontSize = 0
    let frame = 0

    function draw() {
      const length = fontSize * DEPTH
      // Stacked copies at most 1.2 px apart read as one solid edge
      const steps = Math.ceil(length / 1.2)
      name.style.textShadow = Array.from({ length: steps }, (_, i) => {
        const offset = (length * (i + 1)) / steps
        return `${(current.x * offset).toFixed(1)}px ${(current.y * offset).toFixed(1)}px var(--amber)`
      }).join()
    }

    function tick() {
      current.x += (target.x - current.x) * 0.09
      current.y += (target.y - current.y) * 0.09
      draw()
      const distance = Math.abs(target.x - current.x) + Math.abs(target.y - current.y)
      // Stops once settled, so nothing runs while the pointer is still
      frame = distance > 0.004 ? requestAnimationFrame(tick) : 0
    }

    function aim(x: number, y: number) {
      target.x = x
      target.y = y
      if (!frame) frame = requestAnimationFrame(tick)
    }

    function handleMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      const rect = name.getBoundingClientRect()
      const dx = rect.left + rect.width * 0.25 - event.clientX
      const dy = rect.top + rect.height / 2 - event.clientY
      const distance = Math.hypot(dx, dy) || 1
      // The shadow shortens as the light gets close to the name
      const strength = Math.min(1, distance / (fontSize * 0.8))
      aim((dx / distance) * strength, (dy / distance) * strength)
    }

    const handleLeave = () => aim(REST, REST)

    // The font size follows the viewport, so the shadow is rescaled with it
    const observer = new ResizeObserver(() => {
      fontSize = parseFloat(getComputedStyle(name).fontSize)
      draw()
    })
    observer.observe(name)

    if (!reducedMotion) {
      area.addEventListener('pointermove', handleMove)
      area.addEventListener('pointerleave', handleLeave)
    }
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      area.removeEventListener('pointermove', handleMove)
      area.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  return (
    <section ref={section} id="home" className="scroll-mt-16 overflow-hidden">
      {/* Fills the viewport below the 4rem navbar */}
      <div className="wrap flex min-h-[calc(100svh-4rem)] flex-col justify-center py-10">
        <h1
          ref={title}
          className="mb-[0.16em] -ml-[0.04em] text-[min(22.5vw,29svh)] leading-[0.9] font-extrabold tracking-[-0.012em]"
        >
          Gianluca
          <br />
          Malvisi
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <p className="font-display text-[clamp(1.5rem,3.2vw,2.625rem)] leading-tight font-medium text-muted">
            Computer scientist in London
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="button button-primary">
              See my projects
            </a>
            <a href="#contact" className="button">
              Contact me
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
