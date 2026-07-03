'use client'

import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { TextReveal, Stagger, StaggerItem } from '@/components/site/reveal'
import { Magnetic } from '@/components/site/magnetic'
import { plans } from '@/lib/data'

export function MembershipPreview() {
  return (
    <section className="clip-diagonal-reverse bg-card py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">Абонементы</p>
            <TextReveal
              text="Выбери своё оружие"
              className="mt-3 font-display text-5xl uppercase leading-[0.95] tracking-tight md:text-7xl"
            />
          </div>
          <Magnetic>
            <Link
              href="/membership"
              className="group inline-flex items-center gap-2 border border-foreground px-6 py-3 text-sm font-bold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary"
            >
              Сравнить все планы
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Magnetic>
        </div>

        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <StaggerItem key={plan.name} className="h-full">
              <Link
                href="/membership"
                className={`group flex h-full flex-col p-6 transition-transform hover:-translate-y-2 ${
                  plan.featured
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-background hover:border-primary'
                }`}
              >
                <p className="font-display text-2xl uppercase tracking-tight">{plan.name}</p>
                <p className={`mt-1 text-sm ${plan.featured ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                  {plan.tagline}
                </p>
                <p className="mt-6 font-display text-5xl">
                  ${plan.monthly}
                  <span className="text-lg">/мес</span>
                </p>
                <ul className="mt-6 flex flex-col gap-2 text-sm">
                  {plan.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                {plan.featured && (
                  <span className="mt-auto pt-6 text-xs font-bold uppercase tracking-widest">Самый популярный</span>
                )}
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
