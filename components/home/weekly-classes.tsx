'use client'

import Link from 'next/link'
import { ArrowUpRight, Flame } from 'lucide-react'
import { TextReveal, Stagger, StaggerItem } from '@/components/site/reveal'
import { classes, weekDays } from '@/lib/data'

export function WeeklyClasses() {
  // One highlight class per day
  const highlights = weekDays.map((day, i) => {
    const dayClasses = classes.filter((c) => c.day === i)
    return { day, cls: dayClasses.sort((a, b) => b.intensity - a.intensity)[0] }
  })

  return (
    <section className="border-y border-border bg-card py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">На этой неделе</p>
        <TextReveal
          text="Семь дней. Квартал не отдыхает."
          className="mt-3 max-w-3xl text-balance font-display text-5xl uppercase leading-[0.95] tracking-tight md:text-7xl"
        />

        <Stagger className="mt-14 flex flex-col divide-y divide-border border-y border-border" stagger={0.06}>
          {highlights.map(({ day, cls }) => (
            <StaggerItem key={day}>
              <Link
                href="/schedule"
                className="group flex flex-wrap items-center gap-x-6 gap-y-1 py-5 transition-colors hover:bg-background md:gap-x-10"
              >
                <span className="w-28 text-sm font-bold uppercase tracking-widest text-muted-foreground md:w-36">
                  {day}
                </span>
                <span className="font-display text-2xl uppercase tracking-tight transition-colors group-hover:text-primary md:text-4xl">
                  {cls.name}
                </span>
                <span className="text-sm text-muted-foreground">
                  {cls.start} — {cls.trainer}
                </span>
                <span className="ml-auto flex items-center gap-3">
                  <span className="flex gap-0.5" aria-label={`Интенсивность ${cls.intensity} из 3`}>
                    {Array.from({ length: 3 }).map((_, f) => (
                      <Flame
                        key={f}
                        className={`size-4 ${f < cls.intensity ? 'text-primary' : 'text-muted'}`}
                        aria-hidden
                      />
                    ))}
                  </span>
                  <ArrowUpRight className="size-5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
