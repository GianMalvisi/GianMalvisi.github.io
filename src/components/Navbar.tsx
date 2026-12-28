import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'motion/react'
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

  const renderLinks = (underline: boolean) => sections.map(({ id, label }) => (
    <li key={id} className="relative">
      <a
        href={`#${id}`}
        onClick={() => setOpen(false)}
        aria-current={active === id ? 'location' : undefined}
        className="block py-2 text-muted transition-colors hover:text-text aria-[current]:text-accent"
      >
        {label}
      </a>
      {/* The shared layoutId makes the line slide between links */}
      {underline && active === id && (
        <motion.span
          layoutId="active-link"
          className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-accent"
        />
      )}
    </li>
  ))

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto max-w-5xl px-6">
        <div className="flex h-16 items-center justify-between">
          <a href="#home" onClick={() => setOpen(false)} className="font-semibold">
            Gianluca Malvisi
          </a>
          <div className="flex items-center gap-6">
            <ul className="hidden gap-6 text-sm md:flex">{renderLinks(true)}</ul>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="-m-2 cursor-pointer p-2 md:hidden"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <ul id="mobile-menu" hidden={!open} className="pb-4 text-lg md:hidden">
          {renderLinks(false)}
        </ul>
      </nav>
    </header>
  )
}
