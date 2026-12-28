import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

type Props = { text: string; label: string }

export default function CopyButton({ text, label }: Props) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    // Rejected when the browser denies clipboard access
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-5 py-3 transition-colors hover:border-accent"
    >
      {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  )
}
