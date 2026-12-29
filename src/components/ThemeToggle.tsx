import { useState } from 'react'
import { flushSync } from 'react-dom'

type Theme = 'dark' | 'light'

export default function ThemeToggle() {
  // Initial value comes from <html>, already set by the script in index.html
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    const root = document.documentElement

    function apply() {
      // Single transitions are paused, so every color changes in the same frame
      root.dataset.switching = ''
      root.dataset.theme = next
      flushSync(() => setTheme(next))
      // Reading the layout applies the new colors before transitions come back
      root.getBoundingClientRect()
      requestAnimationFrame(() => delete root.dataset.switching)
    }

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    // Cross-fades the whole page at once. Older browsers switch without the fade
    if (document.startViewTransition && !reducedMotion) document.startViewTransition(apply)
    else apply()

    // Storage can be unavailable, e.g. when the browser blocks site data
    try {
      localStorage.setItem('theme', next)
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      className="grid size-11 cursor-pointer place-items-center rounded-full md:-mr-3 text-muted transition-colors hover:text-accent"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="size-5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {next === 'light' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </>
        ) : (
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
        )}
      </svg>
    </button>
  )
}
