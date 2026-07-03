'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Flame } from 'lucide-react'
import { plans } from '@/lib/data'
import { Magnetic } from '@/components/site/magnetic'

export function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-24 md:px-8" aria-label="Планы абонементов">
      <div className="mb-12 flex items-center justify-center gap-4">
        <span
          className={`text-xs font-bold uppercase tracking-widest transition-colors ${!annual ? 'text-foreground' : 'text-muted-foreground'}`}
        >
          Помесячно
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label="Переключить годовую оплату"
          onClick={() => setAnnual(!annual)}
          className="relative h-7 w-14 border border-border bg-card transition-colors hover:border-primary"
        >
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 500, damping: 32 }}
            className={`absolute top-1 size-4.5 bg-primary ${annual ? 'right-1' : 'left-1'}`}
            style={{ width: 18, height: 18 }}
          />
        </button>
        <span
          className={`text-xs font-bold uppercase tracking-widest transition-colors ${annual ? 'text-foreground' : 'text-muted-foreground'}`}
        >
          На год <span className="text-primary">(экономия до 20%)</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan, i) => {
          const price = annual ? plan.annually : plan.monthly
          return (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
              className={`relative flex flex-col border p-7 transition-transform hover:-translate-y-2 ${
                plan.featured ? 'border-primary bg-primary/5' : 'border-border bg-card'
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-7 flex items-center gap-1.5 bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
                  <Flame className="size-3" aria-hidden /> Самый популярный
                </span>
              )}
              <h2 className="font-display text-3xl uppercase tracking-tight">{plan.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>

              <p className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-6xl tracking-tight text-primary">${price}</span>
                <span className="text-sm text-muted-foreground">/ мес</span>
              </p>
              {annual && (
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  при оплате за год &middot; было ${plan.monthly}/мес
                </p>
              )}

              <ul className="mt-7 flex flex-1 flex-col gap-3 text-sm leading-relaxed">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>

              <Magnetic className="mt-8">
                <a
                  href="/contact"
                  data-cursor="hover"
                  className={`block w-full px-6 py-3.5 text-center text-sm font-bold uppercase tracking-widest transition-colors ${
                    plan.featured
                      ? 'bg-primary text-primary-foreground hover:bg-foreground hover:text-background'
                      : 'border border-border hover:border-primary hover:text-primary'
                  }`}
                >
                  Выбрать этот план
                </a>
              </Magnetic>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
