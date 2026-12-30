import type { ComponentType } from 'react'
import About from './components/About'
import Background from './components/Background'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Publication from './components/Publication'
import Section from './components/Section'
import { links } from './links'
import { sections } from './sections'

// Component rendered inside each section, keyed by section id
const contents: Record<string, ComponentType> = {
  about: About,
  publication: Publication,
  projects: Projects,
  background: Background,
  contact: Contact,
}

const year = new Date().getFullYear()

export default function App() {
  return (
    <>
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
        <div className="wrap flex items-center gap-x-6">
          <p className="flex flex-1 flex-wrap justify-between gap-x-6 gap-y-1">
            <span>© {year} Gianluca Malvisi</span>
            <a
              href={links.siteCode}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-accent"
            >
              View on GitHub
            </a>
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="grid size-11 flex-none place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
      </footer>
    </>
  )
}
