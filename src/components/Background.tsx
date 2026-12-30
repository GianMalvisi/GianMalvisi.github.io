import { useRef, useState } from 'react'
import type { ChangeEvent, KeyboardEvent, PointerEvent } from 'react'
import { milestones } from '../content/background'

// Months since year 0, so that dates can be subtracted
function toMonths(date: string) {
  const [year, month] = date.split('-').map(Number)
  return year * 12 + month - 1
}

const monthName = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' })

function formatMonth(date: string) {
  const [year, month] = date.split('-').map(Number)
  return monthName.format(new Date(year, month - 1))
}

const first = toMonths(milestones[0].start)
const length = toMonths(milestones[milestones.length - 1].start) - first
const today = new Date()
const now = Math.min(length, today.getFullYear() * 12 + today.getMonth() - first)

const items = milestones.map((milestone) => {
  const { start, end, shift = 0 } = milestone
  const month = toMonths(start) - first
  const period = end ? `${formatMonth(start)} to ${formatMonth(end)}` : formatMonth(start)
  const future = month > now
  return {
    ...milestone,
    position: month + shift,
    // Zero for single events, which have no period to highlight
    duration: end ? toMonths(end) - first - month - shift : 0,
    future,
    when: future ? `Next, ${period}` : period,
  }
})

// Januaries that fall inside the timeline
const years: number[] = []
for (let year = Math.ceil(first / 12); year * 12 <= first + length; year++) years.push(year)

const latest = items.findLastIndex(({ future }) => !future)
const percent = (months: number) => `${(months / length) * 100}%`

function nearest(position: number) {
  let best = 0
  items.forEach((item, index) => {
    const distance = Math.abs(item.position - position)
    if (distance < Math.abs(items[best].position - position)) best = index
  })
  return best
}

const spring = 'duration-450 ease-[cubic-bezier(0.3,1.25,0.4,1)] motion-reduce:transition-none'

export default function Background() {
  const [selected, setSelected] = useState(latest)
  // Handle position in months: free while dragging, then snapped to a milestone
  const [handle, setHandle] = useState(items[latest].position)
  const swipeStart = useRef<number | null>(null)
  const current = items[selected]

  function select(index: number) {
    const next = Math.max(0, Math.min(items.length - 1, index))
    setSelected(next)
    setHandle(items[next].position)
  }

  function handleDrag(event: ChangeEvent<HTMLInputElement>) {
    const position = Number(event.target.value)
    setHandle(position)
    setSelected(nearest(position))
  }

  // Arrow keys move by milestone instead of by month
  function handleKey(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    select(selected + step)
  }

  function endSwipe(event: PointerEvent) {
    if (swipeStart.current === null) return
    const distance = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(distance) > 40) return select(selected - Math.sign(distance))
    const card = (event.target as Element).closest<HTMLElement>('[data-index]')
    if (card) select(Number(card.dataset.index))
  }

  return (
    <>
      <div
        onPointerDown={(event) => (swipeStart.current = event.clientX)}
        onPointerUp={endSwipe}
        onPointerCancel={() => (swipeStart.current = null)}
        className="relative h-91 sm:h-77 cursor-grab touch-pan-y select-none"
      >
        {items.map(({ title, place, url, details, when, future }, index) => {
          const offset = index - selected
          // Cards further than two places away wait, hidden, at the edges
          const slot = Math.max(-2, Math.min(2, offset))
          return (
            <article
              key={title}
              data-index={index}
              aria-hidden={offset !== 0}
              className={`absolute top-3 left-1/2 -ml-[min(13.75rem,39vw)] h-82 w-[min(27.5rem,78vw)] rounded-[26px] bg-surface p-6 sm:h-68 sm:p-7 transition-[transform,opacity,border-color] ${spring} ${
                future ? 'border-2 border-dashed' : 'border'
              } ${offset === 0 ? 'border-amber' : 'border-line'}`}
              style={{
                transform: `translateX(${slot * 72}%) rotate(${slot * 4}deg) scale(${1 - Math.abs(slot) * 0.12})`,
                opacity: Math.abs(offset) > 2 ? 0 : 1,
                zIndex: items.length - Math.abs(offset),
              }}
            >
              <div className={`transition-opacity duration-400 ${offset ? 'opacity-40' : ''}`}>
                <p className="mb-2.5 font-semibold text-accent">{when}</p>
                <h3 className="text-[clamp(1.375rem,3vw,1.875rem)] leading-tight font-bold">
                  {title}
                </h3>
                <p className="mt-1.5 text-muted">
                  {/* Side cards stay plain, so a click on them only selects them */}
                  {url && offset === 0 ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      draggable={false}
                      className="underline hover:text-accent"
                    >
                      {place}
                    </a>
                  ) : (
                    place
                  )}
                </p>
                <p className="mt-2">{details}</p>
              </div>
            </article>
          )
        })}
      </div>

      <div className="relative mx-auto mt-8 h-22 max-w-250 max-sm:mx-2.5">
        {/* Solid line up to today, dots for what comes next */}
        <div
          className="absolute top-5.5 left-0 h-1.5 rounded-full bg-line"
          style={{ width: percent(now) }}
        />
        <div
          className={`absolute top-5.5 right-0 h-1.5 bg-[radial-gradient(circle,currentColor_2.6px,transparent_3px)] bg-size-[12px_6px] ${
            handle > now ? 'text-amber' : 'text-muted'
          }`}
          style={{ left: `calc(${percent(now)} + 6px)` }}
        />
        <div
          className={`absolute top-5.5 left-0 h-1.5 rounded-full bg-amber transition-[width] ${spring}`}
          style={{ width: percent(Math.min(handle, now)) }}
        />
        <div
          className="absolute top-3 h-6.5 rounded-full bg-amber/20 transition-[left,width] duration-450"
          style={{ left: percent(current.position), width: percent(current.duration) }}
        />
        {years.map((year) => (
          <span
            key={year}
            className="absolute top-12.5 -translate-x-1/2 font-display font-bold text-muted sm:text-lg"
            style={{ left: percent(year * 12 - first) }}
          >
            {year}
          </span>
        ))}
        {items.map(({ title, position, future }) => (
          <span
            key={title}
            className={`absolute top-6.25 size-3 -translate-1/2 rounded-full bg-bg sm:size-3.5 ${
              future ? 'border-2 border-dashed' : 'border-3'
            } ${position <= handle ? 'border-amber' : 'border-bar'}`}
            style={{ left: percent(position) }}
          />
        ))}
        {/* The native slider gives dragging, touch and keyboard for free */}
        <input
          type="range"
          min="0"
          max={length}
          step="0.5"
          value={handle}
          onChange={handleDrag}
          onKeyDown={handleKey}
          onPointerUp={() => select(selected)}
          aria-label="Move along the timeline"
          aria-valuetext={`${current.when}: ${current.title}`}
          className="peer absolute top-0 -left-4.25 m-0 h-12.5 w-[calc(100%+2.125rem)] cursor-grab opacity-0"
        />
        <span
          className={`pointer-events-none absolute top-6.25 size-8.5 -translate-1/2 rounded-full border-[9px] border-text bg-amber outline-offset-4 outline-accent transition-[left] peer-focus-visible:outline-3 ${spring}`}
          style={{ left: percent(handle) }}
        />
      </div>
    </>
  )
}
