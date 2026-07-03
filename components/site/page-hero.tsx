'use client'

import { motion } from 'framer-motion'

export function PageHero({
  eyebrow,
  title,
  outlinedWord,
  description,
}: {
  eyebrow: string
  title: string
  outlinedWord?: string
  description: string
}) {
  return (
    <section className="border-b border-border pb-14 pt-32 md:pb-20 md:pt-44">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-bold uppercase tracking-[0.35em] text-primary"
        >
          {eyebrow}
        </motion.p>
        <h1 className="mt-4 font-display uppercase leading-[0.88] tracking-tight">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.33, 1, 0.68, 1] }}
              className="block text-6xl md:text-[8vw]"
            >
              {title}
            </motion.span>
          </span>
          {outlinedWord && (
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
                className="text-stroke block text-6xl md:text-[8vw]"
              >
                {outlinedWord}
              </motion.span>
            </span>
          )}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground"
        >
          {description}
        </motion.p>
      </div>
    </section>
  )
}
