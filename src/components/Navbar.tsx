import { useEffect, useState } from 'react'
import { sections } from '../sections'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    // Shrinks the observed area to a thin line at 40% of the viewport height,
    // so at most one section is active at a time
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) setActive(target.id)
          else setActive((id) => (id === target.id ? '' : id))
        }
      },
      { rootMargin: '-40% 0px -60% 0px' },
    )
    for (const { id } of sections) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg transition-colors">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          className="-ml-3 h-11 cursor-pointer px-3 font-medium text-muted hover:text-text sm:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
        {/* One list for all sizes: a dropdown on phones, a row from sm up */}
        <ul
          id="menu"
          className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full border-b border-line bg-bg px-2 pt-2 pb-5 text-xl sm:static sm:-ml-3 sm:flex sm:gap-1 sm:border-0 sm:p-0 sm:text-base`}
        >
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? 'location' : undefined}
                className="block rounded-[10px] px-3 py-2.5 font-medium text-muted transition-colors hover:text-text aria-[current]:bg-surface aria-[current]:text-accent"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  )
}
