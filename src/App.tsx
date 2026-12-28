import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Section from './components/Section'
import { sections } from './sections'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        {sections.map(({ id, label }) => (
          <Section key={id} id={id} title={label}>
            <p className="text-muted">Coming soon.</p>
          </Section>
        ))}
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © Gianluca Malvisi
      </footer>
    </>
  )
}
