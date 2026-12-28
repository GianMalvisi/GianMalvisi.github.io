import type { ReactNode } from 'react'
import { motion } from 'motion/react'

type Props = { id: string; title: string; children: ReactNode }

export default function Section({ id, title, children }: Props) {
  return (
    // scroll-mt offsets the sticky navbar when jumping to an anchor
    <section id={id} className="scroll-mt-16 border-t border-line py-20 sm:py-28">
      {/* Animating an inner element keeps the anchor position unaffected */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {children}
      </motion.div>
    </section>
  )
}
