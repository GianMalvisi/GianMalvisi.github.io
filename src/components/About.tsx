import { about } from '../content/about'
import Placeholder from './Placeholder'
import Tilt from './Tilt'

// Shared by the photo and its placeholder, so the layout does not change
const frame = 'aspect-[17/19] w-full'

export default function About() {
  return (
    <div className="grid items-center gap-x-[clamp(2rem,6vw,5.5rem)] gap-y-9 sm:grid-cols-[minmax(0,21.25rem)_1fr]">
      <Tilt maxAngle={9} className="max-w-60 sm:max-w-none">
        {about.photo ? (
          <img
            src={about.photo}
            alt="Gianluca Malvisi"
            loading="lazy"
            className={`${frame} rounded-[26px] object-cover`}
          />
        ) : (
          <Placeholder label="Photo" className={frame} />
        )}
      </Tilt>
      <div>
        <h2 className="section-title">About</h2>
        <div className="mt-5 max-w-[58ch] space-y-4 text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-relaxed">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </div>
  )
}
