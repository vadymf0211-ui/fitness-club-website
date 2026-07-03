'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Calendar, Medal, Plus } from 'lucide-react'
import type { Trainer } from '@/lib/data'

export function TrainerCard({ trainer, index }: { trainer: Trainer; index: number }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 3) * 0.1, duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
      className="group relative flex flex-col overflow-hidden border border-border bg-card transition-colors hover:border-primary"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={trainer.image}
          alt={`${trainer.name} — тренер, ${trainer.specialization}`}
          className="size-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
        <span className="absolute left-4 top-4 bg-background/80 px-2.5 py-1 text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
          {trainer.category}
        </span>
        <span className="absolute right-4 top-4 font-display text-4xl text-stroke" aria-hidden>
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">&ldquo;{trainer.nickname}&rdquo;</p>
          <h2 className="font-display text-3xl uppercase tracking-tight">{trainer.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {trainer.specialization} &middot; {trainer.experience}
          </p>
        </div>
      </div>

      {/* Expand toggle for touch / keyboard */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="flex items-center justify-between px-5 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
      >
        {expanded ? 'Скрыть досье' : 'Полное досье'}
        <motion.span animate={{ rotate: expanded ? 45 : 0 }} aria-hidden>
          <Plus className="size-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-5 border-t border-border px-5 py-5">
              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <Medal className="size-3.5" aria-hidden /> Достижения
                </p>
                <ul className="mt-2 flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
                  {trainer.achievements.map((a) => (
                    <li key={a} className="flex gap-2">
                      <span className="mt-2 size-1 shrink-0 bg-primary" aria-hidden />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <Award className="size-3.5" aria-hidden /> Сертификаты
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {trainer.certifications.map((c) => (
                    <li key={c} className="border border-border px-2 py-0.5 text-xs text-muted-foreground">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <Calendar className="size-3.5" aria-hidden /> Расписание недели
                </p>
                <ul className="mt-2 flex flex-col divide-y divide-border text-sm">
                  {trainer.schedule.map((s) => (
                    <li key={`${s.day}-${s.time}`} className="flex items-center justify-between py-1.5">
                      <span className="w-10 font-bold uppercase text-muted-foreground">{s.day}</span>
                      <span className="flex-1">{s.class}</span>
                      <span className="font-display text-primary">{s.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}
