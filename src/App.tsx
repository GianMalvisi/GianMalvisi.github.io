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
  about: About,
  publication: Publication,
  projects: Projects,
  background: Background,
  contact: Contact,
}

export default function App() {
  return (
    // Honors the reduced motion setting of the operating system
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        {sections.map(({ id, label, ownTitle }, index) => {
          const Content = contents[id]
          return (
            <Section
              key={id}
              id={id}
              title={ownTitle ? undefined : label}
              raised={index % 2 === 0}
            >
              <Content />
            </Section>
          )
        })}
      </main>
      <footer className="border-t border-line py-6 text-muted">
        <div className="wrap flex justify-between gap-6">
          <span>Gianluca Malvisi</span>
          <a href="#home" className="underline hover:text-text">
            Back to top
          </a>
        </div>
      </footer>
    </MotionConfig>
  )
}
