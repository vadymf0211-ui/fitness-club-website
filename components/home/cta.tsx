'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Magnetic } from '@/components/site/magnetic'

export function Cta() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 text-primary-foreground md:py-36">
      <motion.p
        aria-hidden
        initial={{ x: '10%' }}
        whileInView={{ x: '-10%' }}
        viewport={{ once: false }}
        transition={{ duration: 3, ease: 'linear' }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center font-display text-[22vw] uppercase leading-none opacity-10"
      >
        Без оправданий Без оправданий
      </motion.p>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.35em]">Первая тренировка бесплатно</p>
        <h2 className="mt-4 text-balance font-display text-6xl uppercase leading-[0.9] tracking-tight md:text-8xl">
          Железо ждёт
        </h2>
        <p className="mt-5 max-w-md text-pretty leading-relaxed opacity-80">
          Одно бесплатное занятие или визит в свободную зону. Без договора, без карты,
          без навязчивых продаж. Только ты и штанга.
        </p>
        <Magnetic className="mt-9">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 bg-background px-10 py-5 font-bold uppercase tracking-widest text-foreground transition-transform hover:scale-105"
          >
            Записаться на тренировку
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </Magnetic>
      </div>
    </section>
  )
}
