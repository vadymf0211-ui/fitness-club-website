'use client'

import { Dumbbell, Swords, Flame, Snowflake, Clock, Trophy } from 'lucide-react'
import { TextReveal, Stagger, StaggerItem } from '@/components/site/reveal'
import { features } from '@/lib/data'

const icons = { Dumbbell, Swords, Flame, Snowflake, Clock, Trophy } as const

export function Features() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">Пространство</p>
            <TextReveal
              text="Создано для работы. Не для показухи."
              className="mt-3 max-w-xl text-balance font-display text-5xl uppercase leading-[0.95] tracking-tight md:text-7xl"
            />
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Шесть зон. Одна цель. Каждый квадратный метр квартала спроектирован
            вокруг штанги, а не рекламной брошюры.
          </p>
        </div>

        <Stagger className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = icons[feature.icon as keyof typeof icons]
            return (
              <StaggerItem key={feature.title}>
                <div className="group relative h-full bg-background p-8 transition-colors hover:bg-card">
                  <span className="font-display text-sm text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Icon className="mt-6 size-8 text-primary transition-transform group-hover:-translate-y-1 group-hover:scale-110" aria-hidden />
                  <h3 className="mt-5 font-display text-2xl uppercase tracking-tight">{feature.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{feature.desc}</p>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" aria-hidden />
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
