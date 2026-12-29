import { publication } from '../content/publication'
import EagleViewer from './EagleViewer'
import ResultsChart from './ResultsChart'

export default function Publication() {
  const { title, authors, venue, summary, paperUrl, codeUrl } = publication
  const [firstAuthor, ...coauthors] = authors

  return (
    <article>
      <p className="font-display text-[clamp(1.1875rem,2.2vw,1.5rem)] leading-snug font-bold text-accent">
        Peer-reviewed paper, {venue}
      </p>
      <h2 className="mt-3.5 max-w-[26ch] text-[clamp(2rem,4.8vw,3.625rem)] leading-[1.08] font-bold">
        {title}
      </h2>
      <p className="mt-4 text-lg text-muted">
        <strong className="font-semibold text-text">{firstAuthor}</strong>,{' '}
        {coauthors.join(', ')}
      </p>
      <p className="mt-6 max-w-[62ch] text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-relaxed">
        {summary.start}{' '}
        <a
          href={summary.glasses.url}
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-accent"
        >
          {summary.glasses.name}
        </a>{' '}
        {summary.end}
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a
          href={paperUrl}
          target="_blank"
          rel="noreferrer"
          className="button button-primary"
        >
          Read the paper
        </a>
        <a href={codeUrl} target="_blank" rel="noreferrer" className="button">
          See the code
        </a>
      </div>
      <EagleViewer />
      <ResultsChart />
    </article>
  )
}
