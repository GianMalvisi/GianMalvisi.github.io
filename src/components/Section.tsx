import type { ReactNode } from 'react'

type Props = { id: string; title: string; children: ReactNode }

export default function Section({ id, title, children }: Props) {
  return (
    // scroll-mt offsets the sticky navbar when jumping to an anchor
    <section id={id} className="scroll-mt-16 border-t border-line py-20 sm:py-28">
      <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  )
}
