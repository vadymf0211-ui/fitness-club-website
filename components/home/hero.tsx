'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Magnetic } from '@/components/site/magnetic'
import { Counter } from '@/components/site/counter'
import { WorkoutTimer } from '@/components/tools/workout-timer'
import { stats } from '@/lib/data'

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      {/* Background media — looping ken burns motion */}
      <div className="absolute inset-0" aria-hidden>
        <img
          src="/images/hero.png"
          alt=""
          className="animate-ken-burns size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
      </div>

      {/* Floating workout timer */}
      <div className="absolute right-4 top-24 z-10 hidden lg:block xl:right-12">
        <WorkoutTimer floating />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sm font-bold uppercase tracking-[0.35em] text-primary"
        >
          Клуб силовой и функциональной подготовки — с 2016 года
        </motion.p>

        <h1 className="mt-4 font-display uppercase leading-[0.85] tracking-tight">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
              className="block text-[16vw] md:text-[11vw]"
            >
              Iron
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.33, 1, 0.68, 1] }}
              className="text-stroke block text-[16vw] md:text-[11vw]"
            >
              District
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Никаких зеркал для селфи. Никаких плейлистов из смузи-бара. Только 1 200 м&sup2; железа,
            12 элитных тренеров и самое сильное комьюнити в городе.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic>
              <Link
                href="/membership"
                className="group inline-flex items-center gap-3 bg-primary px-8 py-4 font-bold uppercase tracking-widest text-primary-foreground"
              >
                Бесплатная тренировка
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/schedule"
                className="inline-flex items-center gap-3 border border-foreground px-8 py-4 font-bold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary"
              >
                Расписание
              </Link>
            </Magnetic>
          </div>
        </motion.div>

        {/* Animated statistics */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-14 grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-background/80 p-5 backdrop-blur-sm md:p-6">
              <dt className="order-2 mt-1 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="order-1">
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="font-display text-4xl text-primary md:text-5xl"
                />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <motion.div
        aria-hidden
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block"
      >
        <ArrowDown className="size-5 text-primary" />
      </motion.div>
    </section>
  )
}
