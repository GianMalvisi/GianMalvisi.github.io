import Navbar from './components/Navbar'
import Section from './components/Section'
import { sections } from './sections'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6">
        <section
          id="home"
          // Fills the viewport below the 4rem navbar
          className="flex min-h-[calc(100dvh-4rem)] scroll-mt-16 flex-col justify-center gap-6 py-16"
        >
          <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
            Gianluca Malvisi
          </h1>
          <p className="max-w-xl text-lg text-muted">
            MSc Advanced Computer Science student at Queen Mary University of
            London, working on{' '}
            <span className="text-accent">3D computer vision</span>.
          </p>
        </section>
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
