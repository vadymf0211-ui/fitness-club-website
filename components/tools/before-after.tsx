'use client'

import { useRef, useState, useCallback } from 'react'
import { MoveHorizontal } from 'lucide-react'

export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const draggingRef = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
    updateFromClientX(e.clientX)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (draggingRef.current) updateFromClientX(e.clientX)
  }

  const onPointerUp = () => {
    draggingRef.current = false
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 4))
    if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 4))
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-[3/4] w-full select-none overflow-hidden touch-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <img
        src="/images/transform-after.png"
        alt="После: подтянутое мускулистое телосложение в чёрной майке"
        className="absolute inset-0 size-full object-cover"
        draggable={false}
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src="/images/transform-before.png"
          alt="До: обычное телосложение в серой футболке"
          className="absolute inset-0 size-full object-cover"
          draggable={false}
        />
      </div>

      <span className="absolute left-4 top-4 bg-background/80 px-3 py-1 text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
        До
      </span>
      <span className="absolute right-4 top-4 bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
        После — 9-й месяц
      </span>

      {/* Divider handle */}
      <div className="absolute inset-y-0" style={{ left: `${position}%` }} aria-hidden>
        <div className="h-full w-0.5 -translate-x-1/2 bg-primary" />
      </div>
      <button
        type="button"
        role="slider"
        aria-label="Сравнение до и после"
        aria-valuenow={Math.round(position)}
        aria-valuemin={0}
        aria-valuemax={100}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-primary text-primary-foreground focus-visible:outline-2"
        style={{ left: `${position}%` }}
      >
        <MoveHorizontal className="size-5" aria-hidden />
      </button>
    </div>
  )
}
