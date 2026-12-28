import { ArrowUpRight, Mail } from 'lucide-react'
import { contact } from '../content/contact'
import CopyButton from './CopyButton'

export default function Contact() {
  const { message, email, location, profiles } = contact

  return (
    <>
      <p className="max-w-2xl text-lg">{message}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        {email && (
          <>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-bg transition-opacity hover:opacity-85"
            >
              <Mail size={18} aria-hidden />
              {email}
            </a>
            <CopyButton text={email} label="Copy email" />
          </>
        )}
        {profiles.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 transition-colors hover:border-accent"
          >
            {label}
            <ArrowUpRight size={18} aria-hidden />
          </a>
        ))}
      </div>
      <p className="mt-8 text-muted">{location}</p>
    </>
  )
}
