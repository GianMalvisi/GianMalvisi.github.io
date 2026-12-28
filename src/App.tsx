import ThemeToggle from './components/ThemeToggle'

export default function App() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col items-start justify-center gap-6 px-6">
      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
        Gianluca Malvisi
      </h1>
      <p className="max-w-xl text-lg text-muted">
        MSc Advanced Computer Science student at Queen Mary University of
        London, working on <span className="text-accent">3D computer vision</span>.
      </p>
      <ThemeToggle />
    </main>
  )
}
