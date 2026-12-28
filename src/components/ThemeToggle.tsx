import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'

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
      aria-label={`Switch to ${next} theme`}
      className="-m-2 cursor-pointer p-2 text-muted transition-colors hover:text-accent"
    >
      {next === 'light' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}
