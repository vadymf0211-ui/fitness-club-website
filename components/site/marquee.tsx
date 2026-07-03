'use client'

export function Marquee({
  items,
  duration = 30,
  className = '',
  outlined = false,
}: {
  items: string[]
  duration?: number
  className?: string
  outlined?: boolean
}) {
  const row = [...items, ...items]
  return (
    <div aria-hidden className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div
        className="animate-marquee inline-flex items-center gap-8 pr-8"
        style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
      >
        {row.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-8">
            <span
              className={`font-display text-5xl uppercase tracking-tight md:text-7xl ${
                outlined && i % 2 === 1 ? 'text-stroke' : ''
              }`}
            >
              {item}
            </span>
            <span className="size-3 rotate-45 bg-primary" />
          </span>
        ))}
      </div>
    </div>
  )
}
