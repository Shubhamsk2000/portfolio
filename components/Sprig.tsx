/**
 * Sprig: the site's own line-art mascot, a round little seed creature with two leaves on its head.
 * White strokes only; IntroLoader animates it through the class names.
 */
export default function Sprig({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 220" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
      <g className="sprig-leaves">
        <path className="sprig-line" d="M100 64C101 52 98 44 100 34" />
        <g className="sprig-leaf-l">
          <path className="sprig-line" d="M100 34C84 8 56 6 40 16C52 38 78 46 100 34Z" />
          <path className="sprig-line" d="M60 21C74 23 84 27 92 31" />
        </g>
        <g className="sprig-leaf-r">
          <path className="sprig-line" d="M100 34C112 12 136 4 154 11C148 31 124 45 100 34Z" />
          <path className="sprig-line" d="M136 18C126 21 116 26 109 31" />
        </g>
      </g>
      <path className="sprig-line" d="M100 64C144 64 168 100 168 143C168 184 140 204 100 204C60 204 32 184 32 143C32 100 56 64 100 64Z" />
      <path className="sprig-line" d="M50 160C54 173 67 175 73 165" />
      <path className="sprig-line" d="M150 160C146 173 133 175 127 165" />
      <path className="sprig-line" d="M68 202C62 216 90 217 88 204" />
      <path className="sprig-line" d="M132 202C138 216 110 217 112 204" />
      <g className="sprig-face">
        {[77, 123].map((x) => (
          <g key={x} className="sprig-eye">
            <circle cx={x} cy={122} r={14} fill="#fff" stroke="none" />
            <circle className="sprig-pupil" cx={x} cy={122} r={6.5} fill="#070707" stroke="none" />
          </g>
        ))}
        <path className="sprig-line" d="M93 147Q100 154 107 147" />
      </g>
    </svg>
  )
}
