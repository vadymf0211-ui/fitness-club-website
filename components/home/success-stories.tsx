'use client'

import { Quote } from 'lucide-react'
import { TextReveal, FadeIn, Stagger, StaggerItem } from '@/components/site/reveal'
import { BeforeAfter } from '@/components/tools/before-after'
import { testimonials } from '@/lib/data'

export function SuccessStories() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">Истории успеха</p>
            <TextReveal
              text="Доказательства вместо обещаний"
              className="mt-3 text-balance font-display text-5xl uppercase leading-[0.95] tracking-tight md:text-7xl"
            />
            <FadeIn delay={0.2}>
              <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                Потяни ползунок. Это Дерек после девяти месяцев программы «Железный фундамент».
                Каждая трансформация на этой стене заработана под нашей крышей.
              </p>
            </FadeIn>

            <Stagger className="mt-10 flex flex-col gap-4">
              {testimonials.map((t) => (
                <StaggerItem key={t.name}>
                  <blockquote className="group border border-border p-6 transition-colors hover:border-primary">
                    <Quote className="size-5 text-primary" aria-hidden />
                    <p className="mt-3 leading-relaxed text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
                    <footer className="mt-4 flex flex-wrap items-center gap-3">
                      <cite className="font-display text-lg uppercase not-italic tracking-tight">{t.name}</cite>
                      <span className="bg-primary/15 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-primary">
                        {t.result}
                      </span>
                    </footer>
                  </blockquote>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <FadeIn className="lg:sticky lg:top-28">
            <BeforeAfter />
            <p className="mt-3 text-center text-xs uppercase tracking-widest text-muted-foreground">
              Тяни мышью или используй стрелки для сравнения
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
