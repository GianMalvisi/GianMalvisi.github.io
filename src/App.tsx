import type { ComponentType } from 'react'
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
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        {sections.map(({ id, label }) => {
          const Content = contents[id]
          return (
            <Section key={id} id={id} title={label}>
              {Content ? <Content /> : <p className="text-muted">Coming soon.</p>}
            </Section>
          )
        })}
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © Gianluca Malvisi
      </footer>
    </>
  )
}
