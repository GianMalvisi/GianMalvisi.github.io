import { useState } from 'react'
import { metrics, scenes } from '../content/results'
import type { MetricId } from '../content/results'

// Scenes where EAGLE is ahead on all three metrics. For the error, lower is better
const wins = scenes.filter(
  ({ eagle, sa3d }) =>
    eagle.surface > sa3d.surface &&
    eagle.volume > sa3d.volume &&
    eagle.error < sa3d.error,
).length

function average(method: 'eagle' | 'sa3d', metric: MetricId) {
  return scenes.reduce((sum, scene) => sum + scene[method][metric], 0) / scenes.length
}

export default function ResultsChart() {
  const [metric, setMetric] = useState(metrics[0])
  // Index of the inspected scene, or null for the average
  const [selected, setSelected] = useState<number | null>(null)

  const scene = selected === null ? null : scenes[selected]
  const format = (value: number) => value.toFixed(metric.decimals) + metric.unit
  const eagle = scene ? scene.eagle[metric.id] : average('eagle', metric.id)
  const sa3d = scene ? scene.sa3d[metric.id] : average('sa3d', metric.id)

  return (
    <div className="mt-[clamp(3rem,7vw,5.5rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
        <div>
          <h3 className="text-[clamp(3.25rem,8vw,6.5rem)] leading-[0.95] font-extrabold tracking-tight">
            {wins} of {scenes.length}
          </h3>
          <p className="mt-2.5 max-w-[44ch] text-xl">
            test scenes in which EAGLE outperforms the baseline,{' '}
            <a
              href="https://proceedings.neurips.cc/paper_files/paper/2023/hash/525d24400247f884c3419b0b7b1c4829-Abstract-Conference.html"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-accent"
            >
              SA3D
            </a>
            , on every metric. The scenes come from the public{' '}
            <a
              href="https://explorer.projectaria.com/dtc"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-accent"
            >
              Digital Twin Catalog
            </a>{' '}
            dataset.
          </p>
        </div>
        <div
          role="group"
          aria-label="Measure"
          className="flex w-full gap-1 rounded-[14px] bg-track p-1 sm:w-100"
        >
          {metrics.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMetric(item)}
              aria-pressed={item === metric}
              className="min-h-11 flex-1 cursor-pointer rounded-[11px] font-semibold text-muted transition-colors hover:text-text aria-pressed:bg-amber aria-pressed:text-on-amber"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 rounded-[26px] border border-line bg-surface p-[clamp(1.125rem,2.6vw,2rem)]">
        <div className="flex flex-wrap items-baseline gap-x-7 gap-y-1">
          <h4 className="flex-[1_1_12.5rem] font-display text-[1.75rem] leading-tight font-bold">
            {scene ? `${scene.name} scene` : `Average of ${scenes.length} scenes`}
          </h4>
          <p className="font-medium text-muted">
            <span className="mr-2 inline-block size-3.25 rounded bg-amber" />
            EAGLE <b className="font-semibold text-text">{format(eagle)}</b>
          </p>
          <p className="font-medium text-muted">
            <span className="mr-2 inline-block size-3.25 rounded bg-bar" />
            SA3D <b className="font-semibold text-text">{format(sa3d)}</b>
          </p>
        </div>

        <div
          onPointerLeave={(event) => event.pointerType === 'mouse' && setSelected(null)}
          className="mt-4 grid"
          style={{ gridTemplateColumns: `repeat(${scenes.length}, minmax(0, 1fr))` }}
        >
          {scenes.map(({ name, eagle, sa3d }, index) => (
            <button
              key={name}
              type="button"
              onPointerEnter={() => setSelected(index)}
              onFocus={() => setSelected(index)}
              onClick={() => setSelected(index)}
              aria-label={`${name}: EAGLE ${format(eagle[metric.id])}, SA3D ${format(sa3d[metric.id])}`}
              className={`rounded-xl px-[clamp(1px,0.7vw,10px)] pt-2.5 pb-1.5 text-[13px] font-medium ${
                index === selected ? 'bg-track text-text' : 'text-muted'
              }`}
            >
              <span className="flex h-42 items-end gap-0.5 sm:h-55">
                {[eagle, sa3d].map((scores, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded-t transition-[height] duration-500 ${i === 0 ? 'bg-amber' : 'bg-bar'}`}
                    style={{ height: `${(scores[metric.id] / metric.max) * 100}%` }}
                  />
                ))}
              </span>
              {/* Names need about 70 px each, so they only fit on wide screens */}
              <span className="mt-2 hidden text-center lg:block">{name}</span>
            </button>
          ))}
        </div>
        <p className="mt-3.5 text-[15px] text-muted">{metric.description}</p>
      </div>
      <p className="mt-5 text-[15px] text-muted">
        In this comparison, objects were selected with manually placed points instead of
        gaze. The complete gaze-driven pipeline was tested on custom recordings.
      </p>
    </div>
  )
}
