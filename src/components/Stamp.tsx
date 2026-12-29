// Drawn with the paper colors of the postcard, so it looks the same in both themes
const PAPER = '#eceff1'
const INK = '#14181d'
const STONE = '#8a5a17'

export default function Stamp({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 250 170" aria-hidden className={className}>
      <g transform="translate(120 0)">
        <rect x="4" y="4" width="122" height="162" fill="#f2a93b" />
        <circle cx="98" cy="38" r="13" fill="#ffe2b0" />

        {/* London Eye */}
        <g fill="none" stroke="#c9822a" strokeWidth="2">
          <circle cx="96" cy="88" r="25" />
          <circle cx="96" cy="88" r="21" strokeWidth="1" />
          <path d="M71 88h50M96 63v50M78.3 70.3l35.4 35.4M113.7 70.3l-35.4 35.4" strokeWidth="1" />
          <path d="M96 88l-13 42M96 88l13 42" strokeWidth="2.5" />
        </g>

        {/* Houses of Parliament */}
        <path
          d="M4 132v-22h5v-8l3-7 3 7v8h11v-6h4v6h8v28zM60 132v-24h4v-7l3-6 3 6v7h9v-5h3v5h9v-5h3v5h8v-7l3-6 3 6v7h18v24z"
          fill={STONE}
        />
        <g fill="#f2a93b" opacity="0.45">
          {[12, 19, 26, 66, 74, 82, 90, 98, 106, 114].map((x) => (
            <rect key={x} x={x} y="116" width="3" height="9" rx="1.5" />
          ))}
        </g>

        {/* Elizabeth Tower, better known as Big Ben */}
        <g fill={INK}>
          <path d="M48 14l1.5 12h-3z" />
          <path d="M48 22l9 18H39z" />
          <path d="M38 40h20v5H38z" />
          <path d="M40 45h16v5H40z" />
          <path d="M35 50h26v26H35z" />
          <path d="M34 48.5h28v3H34zM34 75h28v3H34z" />
          <path d="M37 78h22v54H37z" />
          <path d="M35 128h26v5H35z" />
          <path d="M34 50v-7l1.5-3 1.5 3v7zM59 50v-7l1.5-3 1.5 3v7z" />
        </g>
        <circle cx="48" cy="63.2" r="9.5" fill={PAPER} />
        <circle cx="48" cy="63.2" r="7.8" fill="none" stroke={INK} strokeWidth="0.8" />
        <path d="M48 57.5v5.7l4 2.3" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M41.5 82v43M45.8 82v43M50.2 82v43M54.5 82v43" stroke="#f2a93b" strokeWidth="1.2" opacity="0.7" />

        {/* Westminster Bridge */}
        <path d="M4 132h122v34H4z" fill={INK} />
        <path d="M10 166a15 13 0 0130 0zM50 166a15 13 0 0130 0zM90 166a15 13 0 0130 0z" fill="#c9822a" />

        {/* Double-decker bus */}
        <g>
          <rect x="68" y="113" width="42" height="29" rx="3.5" fill="#c8281e" />
          <g fill={PAPER}>
            {[72, 80, 88, 96].map((x) => (
              <rect key={x} x={x} y="116.5" width="6.5" height="6" rx="1" />
            ))}
            {[72, 80, 88].map((x) => (
              <rect key={x} x={x} y="127" width="6.5" height="6.5" rx="1" />
            ))}
            <rect x="97" y="127" width="6" height="12" rx="1" />
          </g>
          <circle cx="77" cy="142" r="4" fill={INK} stroke={PAPER} strokeWidth="1.3" />
          <circle cx="101" cy="142" r="4" fill={INK} stroke={PAPER} strokeWidth="1.3" />
        </g>

        {/* Round dashes in the color of the paper cut the perforated edge */}
        <rect
          x="4"
          y="4"
          width="122"
          height="162"
          fill="none"
          stroke={PAPER}
          strokeWidth="8"
          strokeDasharray="0 10.14"
          strokeLinecap="round"
        />
      </g>

      {/* Postmark */}
      <g
        fill="none"
        stroke="#57606a"
        strokeWidth="2.2"
        className="opacity-75 transition-transform duration-350 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:-translate-x-2 group-hover:translate-y-1.5 motion-reduce:transition-none"
      >
        <circle cx="82" cy="84" r="36" />
        <circle cx="82" cy="84" r="26" />
        <path d="M2 68q11-7 22 0t22 0M2 80q11-7 22 0t22 0M2 92q11-7 22 0t22 0M2 104q11-7 22 0t22 0" />
        <text
          x="82"
          y="88"
          textAnchor="middle"
          fill="#57606a"
          stroke="none"
          className="font-display text-[12.5px] font-bold"
        >
          London
        </text>
      </g>
    </svg>
  )
}
