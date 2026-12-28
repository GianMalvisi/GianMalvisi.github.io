import { ArrowUpRight } from 'lucide-react'
import { publication } from '../content/publication'
import CopyButton from './CopyButton'
import Placeholder from './Placeholder'

export default function Publication() {
  const { title, authors, venue, summary, results, image, paperUrl, codeUrl, bibtex } =
    publication
  const [firstAuthor, ...coauthors] = authors
  // Links without a URL are not rendered
  const buttons = [
    { label: 'Paper', href: paperUrl },
    { label: 'Code', href: codeUrl },
  ].filter(({ href }) => href)

  return (
    <article>
      <p className="text-accent">Peer-reviewed paper, {venue}</p>
      <h3 className="mt-3 max-w-3xl text-2xl font-semibold text-balance sm:text-3xl">
        {title}
      </h3>
      <p className="mt-3 text-muted">
        <strong className="font-semibold text-text">{firstAuthor}</strong>,{' '}
        {coauthors.join(', ')}
      </p>
      {image ? (
        <img src={image} alt={`Overview of ${title}`} className="mt-10 w-full rounded-xl" />
      ) : (
        <Placeholder label="Paper figure" className="mt-10 aspect-[5/2]" />
      )}
      <p className="mt-10 max-w-2xl text-lg">{summary}</p>
      <dl className="mt-10 grid gap-8 sm:grid-cols-3">
        {results.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-muted">{label}</dt>
            <dd className="text-4xl font-semibold tracking-tight">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 flex flex-wrap gap-4">
        {buttons.map(({ label, href }) => (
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
        <CopyButton text={bibtex} label="Copy citation" />
      </div>
    </article>
  )
}
