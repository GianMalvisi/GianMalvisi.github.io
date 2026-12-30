import { useState } from 'react'
import type { CSSProperties } from 'react'
import { projects } from '../content/projects'
import { projectArt } from './projectArt'

type DescriptionProps = Pick<(typeof projects)[number], 'description' | 'link'>

function Description({ description, link }: DescriptionProps) {
  if (!link) return description
  const [before, after] = description.split(link.text)
  return (
    <>
      {before}
      <a
        href={link.url}
        target="_blank"
        rel="noreferrer"
        // Hidden cards must not receive keyboard focus on wide screens
        className="underline hover:text-accent sm:invisible sm:group-data-[open=true]:visible"
      >
        {link.text}
      </a>
      {after}
    </>
  )
}

export default function Projects() {
  const [open, setOpen] = useState(0)

  return (
    // Phones: a stack of open cards. From sm up: a row where one card is wide at a time
    <ul className="@container grid gap-4 sm:flex">
      {projects.map(({ id, title, description, link, details, image, codeUrl }, index) => (
        <li
          key={id}
          data-open={index === open}
          onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(index)}
          className="group sticky top-(--stack-top) flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-line bg-bg transition-[flex-grow,border-color] duration-550 ease-[cubic-bezier(0.3,1.25,0.4,1)] data-[open=true]:border-amber sm:static sm:flex-[1_1_0%] sm:data-[open=true]:grow-[3.4]"
          // Each card stops slightly lower, so the previous ones stay visible behind it
          style={{ '--stack-top': `${4.75 + index * 0.875}rem` } as CSSProperties}
        >
          <button
            type="button"
            onClick={() => setOpen(index)}
            onFocus={() => setOpen(index)}
            aria-expanded={index === open}
            className="w-full cursor-pointer rounded-[26px] text-left focus-visible:-outline-offset-4"
          >
            <span className="block h-[clamp(13.75rem,28vw,21.25rem)]">
              {image ? (
                <img
                  src={image}
                  alt={`Screenshot of ${title}`}
                  loading="lazy"
                  className="size-full object-cover"
                />
              ) : (
                projectArt[id]
              )}
            </span>
            <span className="block px-5.5 pt-5 font-display text-[1.75rem] leading-tight font-bold whitespace-nowrap sm:max-lg:px-3.5 sm:max-lg:text-[1.3rem]">
              {title}
            </span>
          </button>
          {/* A fixed width stops the text from reflowing while the card grows */}
          <div className="px-5.5 pt-2.5 pb-6 transition-opacity duration-250 sm:w-[56cqw] sm:opacity-0 sm:group-data-[open=true]:opacity-100 sm:group-data-[open=true]:delay-200 sm:max-lg:px-3.5">
            <p className="max-w-[60ch]">
              <Description description={description} link={link} />
            </p>
            <p className="mt-2 text-muted">{details}</p>
            {codeUrl && (
              <a
                href={codeUrl}
                target="_blank"
                rel="noreferrer"
                // Hidden cards must not receive keyboard focus on wide screens
                className="mt-3 inline-block font-semibold text-accent hover:underline sm:invisible sm:group-data-[open=true]:visible"
              >
                Explore code
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
