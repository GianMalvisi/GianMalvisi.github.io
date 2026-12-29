import type { ReactNode } from 'react'

type Props = { id: string; title: string; raised: boolean; children: ReactNode }

export default function Section({ id, title, raised, children }: Props) {
  return (
    // scroll-mt offsets the sticky navbar when jumping to an anchor
    <section
      id={id}
      className={`scroll-mt-16 py-[clamp(3.5rem,8vw,7rem)] ${raised ? 'bg-surface' : ''}`}
    >
      <div className="wrap">
        <h2 className="mb-10 text-[clamp(2.25rem,5.4vw,3.75rem)] leading-none font-bold">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
