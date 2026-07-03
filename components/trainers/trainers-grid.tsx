'use client'

import { useMemo, useState } from 'react'
import { trainers } from '@/lib/data'
import { TrainerCard } from '@/components/trainers/trainer-card'

const categories = ['Все', 'Сила', 'Выносливость', 'Единоборства', 'Атлетизм', 'Мобильность']

export function TrainersGrid() {
  const [category, setCategory] = useState('Все')

  const filtered = useMemo(
    () => (category === 'Все' ? trainers : trainers.filter((t) => t.category === category)),
    [category],
  )

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-24 md:px-8" aria-label="Состав тренеров">
      <div className="mb-10 flex flex-wrap items-center gap-2" role="group" aria-label="Фильтр тренеров по направлению">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`border px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
              category === c
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
            }`}
          >
            {c}
          </button>
        ))}
        <p className="ml-auto text-xs uppercase tracking-widest text-muted-foreground">
          {filtered.length}{' '}
          {filtered.length === 1 ? 'тренер' : filtered.length < 5 ? 'тренера' : 'тренеров'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((trainer, i) => (
          <TrainerCard key={trainer.slug} trainer={trainer} index={i} />
        ))}
      </div>
    </section>
  )
}
