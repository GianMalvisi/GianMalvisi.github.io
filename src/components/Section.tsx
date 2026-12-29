import type { ReactNode } from 'react'

type Props = { id: string; title?: string; raised: boolean; children: ReactNode }

export default function Section({ id, title, raised, children }: Props) {
  return (
    // scroll-mt offsets the sticky navbar when jumping to an anchor
    <section
      id={id}
      className={`scroll-mt-16 overflow-x-clip py-[clamp(3.5rem,8vw,7rem)] ${raised ? 'bg-surface' : ''}`}
    >
      <div className="wrap">
        {title && <h2 className="section-title mb-10">{title}</h2>}
        {children}
      </div>
    </section>
  )
}
