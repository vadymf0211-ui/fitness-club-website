'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Clock, Flame, User, X } from 'lucide-react'
import Link from 'next/link'
import { classCategories, classes, weekDays, type ScheduleClass } from '@/lib/data'

function toMinutes(t: string) {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

function useNow() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])
  return now
}

function isLive(c: ScheduleClass, now: Date | null) {
  if (!now) return false
  const jsDay = now.getDay() // 0 = Sunday
  const ourDay = (jsDay + 6) % 7 // 0 = Monday
  if (c.day !== ourDay) return false
  const mins = now.getHours() * 60 + now.getMinutes()
  return mins >= toMinutes(c.start) && mins < toMinutes(c.end)
}

const intensityLabel = ['Низкая', 'Средняя', 'Высокая']

export function ScheduleBoard() {
  const now = useNow()
  const defaultDay = now ? (now.getDay() + 6) % 7 : 0
  const [day, setDay] = useState<number | null>(null)
  const [category, setCategory] = useState('Все')
  const [selected, setSelected] = useState<ScheduleClass | null>(null)
  const [booked, setBooked] = useState<Record<string, boolean>>({})
  const [confirmed, setConfirmed] = useState(false)

  const activeDay = day ?? defaultDay

  const filtered = useMemo(
    () =>
      classes
        .filter((c) => c.day === activeDay)
        .filter((c) => category === 'Все' || c.category === category)
        .sort((a, b) => toMinutes(a.start) - toMinutes(b.start)),
    [activeDay, category],
  )

  function openBooking(c: ScheduleClass) {
    setSelected(c)
    setConfirmed(false)
  }

  function confirmBooking() {
    if (!selected) return
    setBooked((b) => ({ ...b, [selected.id]: true }))
    setConfirmed(true)
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-24 md:px-8" aria-label="Расписание занятий на неделю">
      {/* Day tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-border" role="tablist" aria-label="Выбор дня">
        {weekDays.map((d, i) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={activeDay === i}
            onClick={() => setDay(i)}
            className={`relative shrink-0 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-colors md:px-6 ${
              activeDay === i ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="hidden md:inline">{d}</span>
            <span className="md:hidden">{d.slice(0, 3)}</span>
            {activeDay === i && (
              <motion.span layoutId="day-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* Category filters */}
      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Фильтр занятий по направлению">
        {['Все', ...classCategories].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`border px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-colors ${
              category === c
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Class list */}
      <div className="mt-8 flex flex-col divide-y divide-border border border-border bg-card">
        {filtered.length === 0 && (
          <p className="p-10 text-center text-sm text-muted-foreground">
            {category !== 'Все' ? `Занятий «${category}» в этот день нет` : 'Занятий нет'} ({weekDays[activeDay]}). Железо отдыхает — и тебе стоит.
          </p>
        )}
        {filtered.map((c, i) => {
          const live = isLive(c, now)
          const isBooked = booked[c.id]
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              className="group flex flex-col gap-3 p-5 transition-colors hover:bg-primary/5 md:flex-row md:items-center md:gap-6"
            >
              <div className="flex w-28 shrink-0 items-center gap-2 font-display text-2xl text-primary">
                {c.start}
                <span className="text-sm text-muted-foreground">&ndash; {c.end}</span>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-2xl uppercase tracking-tight">{c.name}</h3>
                  {live && (
                    <span className="flex items-center gap-1.5 bg-primary px-2 py-0.5 text-xs font-bold uppercase tracking-widest text-primary-foreground">
                      <span className="size-1.5 animate-pulse rounded-full bg-primary-foreground" aria-hidden />
                      Идёт сейчас
                    </span>
                  )}
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <User className="size-3.5" aria-hidden />
                    <Link href="/trainers" className="transition-colors hover:text-primary">
                      {c.trainer}
                    </Link>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Flame className="size-3.5" aria-hidden />
                    Интенсивность: {intensityLabel[c.intensity - 1].toLowerCase()}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3.5" aria-hidden />
                    Мест: {c.spots}
                  </span>
                </p>
              </div>

              <span className="hidden border border-border px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-muted-foreground md:inline">
                {c.category}
              </span>

              <button
                type="button"
                onClick={() => openBooking(c)}
                disabled={isBooked}
                data-cursor="hover"
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors ${
                  isBooked
                    ? 'cursor-default border border-primary text-primary'
                    : 'bg-primary text-primary-foreground hover:bg-foreground hover:text-background'
                }`}
              >
                {isBooked ? 'Забронировано' : 'Занять место'}
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Booking modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Бронирование: ${selected.name}`}
          >
            <motion.div
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 24 }}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              className="w-full max-w-md border border-border bg-card p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  {confirmed ? 'Место закреплено' : 'Забронируй место'}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Закрыть окно бронирования"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>

              {confirmed ? (
                <div className="mt-4 flex flex-col items-start gap-4">
                  <span className="flex size-12 items-center justify-center bg-primary text-primary-foreground">
                    <Check className="size-6" aria-hidden />
                  </span>
                  <h3 className="font-display text-3xl uppercase tracking-tight">Ты в деле</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {selected.name} с тренером {selected.trainer}: {weekDays[selected.day]}, {selected.start}. Приходи
                    за 10 минут. Возьми воду. Возьми настрой.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="mt-2 w-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    Готово
                  </button>
                </div>
              ) : (
                <div className="mt-4 flex flex-col gap-4">
                  <h3 className="font-display text-3xl uppercase tracking-tight">{selected.name}</h3>
                  <dl className="flex flex-col gap-2 text-sm">
                    <div className="flex justify-between border-b border-border pb-2">
                      <dt className="text-muted-foreground">Тренер</dt>
                      <dd>{selected.trainer}</dd>
                    </div>
                    <div className="flex justify-between border-b border-border pb-2">
                      <dt className="text-muted-foreground">Когда</dt>
                      <dd>
                        {weekDays[selected.day]}, {selected.start}&ndash;{selected.end}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-border pb-2">
                      <dt className="text-muted-foreground">Интенсивность</dt>
                      <dd>{intensityLabel[selected.intensity - 1]}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Свободных мест</dt>
                      <dd className="text-primary">{selected.spots}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={confirmBooking}
                    className="mt-2 w-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    Подтвердить бронь
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
