import type { ComponentType } from 'react'
import { MotionConfig } from 'motion/react'
import About from './components/About'
import Background from './components/Background'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Publication from './components/Publication'
import Section from './components/Section'
import { sections } from './sections'

// Component rendered inside each section, keyed by section id
const contents: Record<string, ComponentType> = {
  publication: Publication,
  projects: Projects,
  about: About,
  background: Background,
  contact: Contact,
}

export default function App() {
  return (
    // Honors the reduced motion setting of the operating system
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        {sections.map(({ id, label }) => {
          const Content = contents[id]
          return (
            <Section key={id} id={id} title={label}>
              <Content />
            </Section>
          )
        })}
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © Gianluca Malvisi
      </footer>
    </MotionConfig>
  )
}
