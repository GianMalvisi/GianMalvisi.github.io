import { ArrowUpRight } from 'lucide-react'
import { projects } from '../content/projects'
import Placeholder from './Placeholder'
import Tilt from './Tilt'

export default function Projects() {
  return (
    <ul className="space-y-16">
      {projects.map(({ title, kind, description, role, tags, image, codeUrl }) => (
        <li key={title} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <Tilt>
            {image ? (
              <img
                src={image}
                alt={`Screenshot of ${title}`}
                loading="lazy"
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            ) : (
              <Placeholder label="Screenshot" className="aspect-[16/10]" />
            )}
          </Tilt>
          <div>
            <h3 className="text-2xl font-semibold">{title}</h3>
            <p className="mt-1 text-muted">{kind}</p>
            <p className="mt-4">{description}</p>
            <p className="mt-2">{role}</p>
            <p className="mt-4 text-sm text-muted">{tags.join(', ')}</p>
            {codeUrl && (
              <a
                href={codeUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-accent hover:underline"
              >
                View code
                <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
