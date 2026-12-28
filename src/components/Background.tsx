import { background } from '../content/background'

export default function Background() {
  return (
    <ul className="space-y-10">
      {background.map(({ title, place, period, details }) => (
        <li key={title} className="sm:grid sm:grid-cols-[10rem_1fr]">
          <p className="text-muted">{period}</p>
          <div>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="mt-1 text-muted">{place}</p>
            {details && <p className="mt-3 max-w-2xl">{details}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}
