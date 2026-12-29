import { useState } from 'react'

type Theme = 'dark' | 'light'

export default function ThemeToggle() {
  // Initial value comes from <html>, already set by the script in index.html
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.dataset.theme = next
    // Storage can be unavailable, e.g. when the browser blocks site data
    try {
      localStorage.setItem('theme', next)
    } catch {}
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="-mr-3 h-11 cursor-pointer px-3 font-medium text-muted transition-colors hover:text-text"
    >
      {next === 'light' ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
