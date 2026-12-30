import { contact } from '../content/contact'
import Stamp from './Stamp'
import Tilt from './Tilt'

export default function Contact() {
  return (
    <Tilt maxAngle={5} className="mx-auto max-w-210">
      {/* Paper colors, the same in both themes */}
      <div className="group grid rounded-[22px] border border-[#c5ccd3] bg-[#eceff1] text-[#14181d] shadow-[0_24px_60px_-30px_#000a] sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-7 p-[clamp(1.25rem,3vw,2.25rem)]">
          <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-none font-bold">
            Contact me
          </h2>
          <div className="max-w-[34ch] text-lg text-balance leading-relaxed">
            {contact.message.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <div className="border-t-2 border-[#c5ccd3] p-[clamp(1.25rem,3vw,2.25rem)] sm:border-t-0 sm:border-l-2">
          <Stamp className="mb-5 ml-auto w-44" />
          {contact.lines.map(({ label, text, href }) => (
            <a
              key={label}
              href={href}
              // Email opens the mail app, so it needs no new tab
              {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
              className="block border-b-2 border-[#aab4be] pt-2.5 pb-1.5 transition-[border-color,padding] duration-200 hover:border-amber-dark hover:pl-2"
            >
              <span className="block text-[15px] text-[#57606a]">{label}</span>
              <span className="font-display text-[clamp(1.1875rem,1.9vw,1.375rem)] leading-tight font-bold wrap-anywhere">
                {text}
              </span>
            </a>
          ))}
        </div>
      </div>
    </Tilt>
  )
}
