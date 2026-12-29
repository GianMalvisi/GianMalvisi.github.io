import { useState } from 'react'

type Props = { text: string; label: string }

export default function CopyButton({ text, label }: Props) {
  const [message, setMessage] = useState(label)

  async function copy() {
    // Rejected when the browser denies clipboard access
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied')
    } catch {
      setMessage('Copy failed')
    }
    setTimeout(() => setMessage(label), 2000)
  }

  return (
    <button type="button" onClick={copy} className="button justify-center">
      {/* The hidden label keeps the width fixed while the message changes */}
      <span className="grid">
        <span aria-live="polite" className="col-start-1 row-start-1 text-center">
          {message}
        </span>
        <span aria-hidden className="invisible col-start-1 row-start-1">
          {label}
        </span>
      </span>
    </button>
  )
}
