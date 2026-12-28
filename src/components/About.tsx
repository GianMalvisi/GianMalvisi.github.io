import { about } from '../content/about'
import Placeholder from './Placeholder'

export default function About() {
  return (
    <div className="grid items-start gap-10 md:grid-cols-[16rem_1fr] md:gap-16">
      {about.photo ? (
        <img
          src={about.photo}
          alt="Gianluca Malvisi"
          loading="lazy"
          className="aspect-square w-full max-w-64 rounded-xl object-cover"
        />
      ) : (
        <Placeholder label="Photo" className="aspect-square w-full max-w-64" />
      )}
      <div>
        <div className="max-w-2xl space-y-4 text-lg">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <dl className="mt-10 space-y-4">
          {about.skills.map(({ group, items }) => (
            <div key={group} className="sm:grid sm:grid-cols-[10rem_1fr]">
              <dt className="text-muted">{group}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
