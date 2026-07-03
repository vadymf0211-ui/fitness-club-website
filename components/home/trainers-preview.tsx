'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { TextReveal } from '@/components/site/reveal'
import { Magnetic } from '@/components/site/magnetic'
import { trainers } from '@/lib/data'

export function TrainersPreview() {
  const featured = [trainers[0], trainers[3], trainers[2], trainers[1]]

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">Тренеры</p>
            <TextReveal
              text="Тебя тренируют звери"
              className="mt-3 font-display text-5xl uppercase leading-[0.95] tracking-tight md:text-7xl"
            />
          </div>
          <Magnetic>
            <Link
              href="/trainers"
              className="group inline-flex items-center gap-2 border border-foreground px-6 py-3 text-sm font-bold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary"
            >
              Все 12 тренеров
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Magnetic>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {featured.map((trainer, i) => (
            <motion.div
              key={trainer.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
              className={i % 2 === 1 ? 'lg:mt-12' : ''}
            >
              <Link href="/trainers" className="group block">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={`${trainer.name} — тренер, ${trainer.specialization}`}
                    className="size-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">
                      &ldquo;{trainer.nickname}&rdquo;
                    </p>
                    <p className="font-display text-xl uppercase tracking-tight md:text-2xl">{trainer.name}</p>
                    <p className="text-xs text-muted-foreground">{trainer.specialization}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
