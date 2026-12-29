import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { frame, objects } from '../content/eagle'
import type { createEagleScene } from '../eagleScene'

type EagleScene = Awaited<ReturnType<typeof createEagleScene>>

// Time the pointer rests on an object before it is chosen, like a gaze fixation
const DWELL = 600

const panel =
  'relative h-[78vw] overflow-hidden rounded-[26px] border border-line bg-[radial-gradient(circle_at_50%_45%,#2b3641,#0a0c0f_78%)] text-[#e9ecef] sm:h-[clamp(17.5rem,40vw,31.25rem)]'
const caption =
  'pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0a0c0fe6] to-transparent px-5.5 pt-11 pb-4 font-display text-[clamp(1.1875rem,2vw,1.5rem)] leading-tight font-bold'

export default function EagleViewer() {
  const output = useRef<HTMLDivElement>(null)
  const gaze = useRef<SVGSVGElement>(null)
  const timer = useRef(0)
  const [scene, setScene] = useState<EagleScene | null>(null)
  const [failed, setFailed] = useState(false)
  const [selected, setSelected] = useState(0)
  const [dwelling, setDwelling] = useState(false)

  // Three.js and the meshes are only downloaded when the viewer is close to the screen
  useEffect(() => {
    let cancelled = false
    let created: EagleScene | undefined
    const container = output.current!
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        try {
          const { createEagleScene } = await import('../eagleScene')
          if (cancelled) return
          created = await createEagleScene(container, objects)
          if (cancelled) created.dispose()
          else setScene(created)
        } catch (error) {
          console.error(error)
          if (!cancelled) setFailed(true)
        }
      },
      { rootMargin: '300px' },
    )
    observer.observe(container)
    return () => {
      cancelled = true
      observer.disconnect()
      created?.dispose()
    }
  }, [])

  useEffect(() => scene?.show(selected), [scene, selected])
  useEffect(() => () => clearTimeout(timer.current), [])

  function followPointer(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    gaze.current!.style.transform = `translate(${x}px, ${y}px)`
    gaze.current!.style.opacity = '1'
  }

  function startDwell(event: PointerEvent, index: number) {
    if (event.pointerType !== 'mouse') return
    setDwelling(true)
    timer.current = window.setTimeout(() => setSelected(index), DWELL)
  }

  function stopDwell() {
    setDwelling(false)
    clearTimeout(timer.current)
  }

  return (
    <div className="mt-[clamp(2.25rem,5vw,3.5rem)] grid gap-4 sm:grid-cols-2">
      <figure
        onPointerMove={followPointer}
        onPointerLeave={() => (gaze.current!.style.opacity = '0')}
        className={`${panel} pointer-fine:cursor-none`}
      >
        {/* Square like the image and anchored to the bottom, so markers use plain percentages */}
        <div className="absolute inset-x-0 bottom-0 aspect-square">
          <img
            src={frame}
            alt="Video frame from the smart glasses: a table with an action figure, a gnome and two small toys"
            loading="lazy"
            className="size-full"
          />
          {objects.map(({ name, x, y, radius, model }, index) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              onPointerEnter={(event) => startDwell(event, index)}
              onPointerLeave={stopDwell}
              className={`absolute aspect-square -translate-1/2 rounded-full border-3 border-white opacity-75 transition hover:scale-108 aria-pressed:border-amber aria-pressed:opacity-100 pointer-fine:cursor-none ${model ? '' : 'border-dashed'}`}
              // Never smaller than a comfortable touch target
              style={{ left: `${x}%`, top: `${y}%`, width: `max(44px, ${radius * 2}%)` }}
            />
          ))}
        </div>
        <svg
          ref={gaze}
          viewBox="0 0 64 64"
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 -m-8 size-16 opacity-0"
        >
          <circle cx="32" cy="32" r="4" fill="white" />
          <circle
            cx="32"
            cy="32"
            r="25"
            pathLength="1"
            fill="none"
            stroke="var(--amber)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="1"
            transform="rotate(-90 32 32)"
            style={{
              strokeDashoffset: dwelling ? 0 : 1,
              opacity: dwelling ? 1 : 0,
              transition: dwelling ? `stroke-dashoffset ${DWELL}ms linear` : 'none',
            }}
          />
        </svg>
        <figcaption className={caption}>Look at an object in the recording</figcaption>
      </figure>

      <figure className={panel}>
        <div
          ref={output}
          className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
        />
        <figcaption aria-live="polite" className={caption}>
          {objects[selected].name}
          <span className="mt-1 block font-sans text-base font-normal text-[#c5ccd3]">
            {failed
              ? 'The 3D view could not load in this browser.'
              : objects[selected].outcome}
          </span>
        </figcaption>
      </figure>
    </div>
  )
}
