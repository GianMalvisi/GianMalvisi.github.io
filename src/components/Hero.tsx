import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { links } from '../links'

const profiles = [
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
]

// The container reveals its children one after the other
const container = { visible: { transition: { staggerChildren: 0.12 } } }
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
} as const

export default function Hero() {
  return (
    <motion.section
      id="home"
      variants={container}
      initial="hidden"
      animate="visible"
      // Fills the viewport below the 4rem navbar
      className="wrap flex min-h-[calc(100dvh-4rem)] scroll-mt-16 flex-col items-start justify-center gap-6 py-16"
    >
      <motion.h1 variants={item} className="text-5xl font-semibold tracking-tight sm:text-7xl">
        Gianluca Malvisi
      </motion.h1>
      <motion.p variants={item} className="max-w-2xl text-2xl text-balance sm:text-3xl">
        I turn what people look at into{' '}
        <span className="text-accent">3D models</span>.
      </motion.p>
      <motion.p variants={item} className="max-w-xl text-lg text-muted">
        MSc Advanced Computer Science student at Queen Mary University of
        London, and first author of EAGLE, a peer-reviewed paper published at
        Eurographics STAG 2026.
      </motion.p>
      <motion.div variants={item} className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a
          href="#publication"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-bg transition-opacity hover:opacity-85"
        >
          See the publication
          <ArrowDown size={18} aria-hidden />
        </a>
        {profiles.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 py-2 text-muted transition-colors hover:text-text"
          >
            {label}
            <ArrowUpRight size={16} aria-hidden />
          </a>
        ))}
      </motion.div>
    </motion.section>
  )
}
