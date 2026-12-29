import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { sections } from '../sections'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const list = useRef<HTMLUListElement>(null)
  const underline = useRef<HTMLLIElement>(null)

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

  // Moves the underline below the active link
  useLayoutEffect(() => {
    const line = underline.current!
    function place() {
      const link = list.current!.querySelector<HTMLElement>('[aria-current]')
      line.style.opacity = link ? '1' : '0'
      if (!link) return
      line.style.width = `${link.offsetWidth}px`
      line.style.transform = `translateX(${link.offsetLeft}px)`
    }
    place()
    // Link positions change with the viewport and once the web font has loaded
    const observer = new ResizeObserver(place)
    observer.observe(list.current!)
    return () => observer.disconnect()
  }, [active])

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="font-display text-xl font-bold"
        >
          Gianluca Malvisi
        </a>
        <div className="flex items-center gap-3 sm:gap-6">
          {/* One list for all sizes: a dropdown on phones, a row from md up */}
          <ul
            ref={list}
            id="menu"
            className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full border-b border-line bg-bg px-[max(5vw,1.25rem)] pt-2 pb-5 text-xl md:relative md:inset-auto md:flex md:gap-6 md:border-0 md:bg-transparent md:p-0 md:text-[15px]`}
          >
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? 'location' : undefined}
                  className="block py-2.5 text-muted transition-colors hover:text-text aria-[current]:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
            <li
              ref={underline}
              aria-hidden
              className="absolute bottom-0 left-0 hidden h-0.5 rounded-full bg-accent transition-[transform,width,opacity] duration-350 ease-out md:block"
            />
          </ul>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-3 grid size-11 cursor-pointer place-items-center md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="size-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  )
}
