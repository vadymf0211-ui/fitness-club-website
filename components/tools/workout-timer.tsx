'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play, RotateCcw } from 'lucide-react'

const PRESETS = [
  { label: 'EMOM', seconds: 60 },
  { label: 'Табата', seconds: 20 },
  { label: 'Отдых', seconds: 90 },
  { label: '3 мин', seconds: 180 },
]

export function WorkoutTimer({ floating = false }: { floating?: boolean }) {
  const [preset, setPreset] = useState(PRESETS[0])
  const [remaining, setRemaining] = useState(PRESETS[0].seconds)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false)
          return preset.seconds
        }
        return prev - 1
      })
    }, 1000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [running, preset.seconds])

  const minutes = Math.floor(remaining / 60)
  const seconds = remaining % 60
  const progress = 1 - remaining / preset.seconds

  const selectPreset = (p: (typeof PRESETS)[number]) => {
    setPreset(p)
    setRemaining(p.seconds)
    setRunning(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: floating ? 1.2 : 0, duration: 0.6 }}
      className="w-full max-w-xs border border-border bg-background/85 p-4 backdrop-blur-md"
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Таймер тренировки</p>
        <span className="relative flex size-2">
          {running && <span className="absolute inline-flex size-full animate-ping bg-primary opacity-75" />}
          <span className={`relative inline-flex size-2 ${running ? 'bg-primary' : 'bg-muted-foreground'}`} />
        </span>
      </div>

      <p className="mt-2 font-display text-6xl tabular-nums tracking-tight" aria-live="polite">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </p>

      <div className="mt-2 h-1 w-full bg-muted" role="presentation">
        <div className="h-full bg-primary transition-[width] duration-1000 ease-linear" style={{ width: `${progress * 100}%` }} />
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => selectPreset(p)}
            className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider transition-colors ${
              preset.label === p.label
                ? 'bg-primary text-primary-foreground'
                : 'border border-border text-muted-foreground hover:border-primary hover:text-primary'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => setRunning(!running)}
          className="flex flex-1 items-center justify-center gap-2 bg-primary py-2 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02]"
        >
          {running ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          {running ? 'Пауза' : 'Старт'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRemaining(preset.seconds)
            setRunning(false)
          }}
          aria-label="Сбросить таймер"
          className="flex size-9 items-center justify-center border border-border transition-colors hover:border-primary hover:text-primary"
        >
          <RotateCcw className="size-4" aria-hidden />
        </button>
      </div>
    </motion.div>
  )
}
