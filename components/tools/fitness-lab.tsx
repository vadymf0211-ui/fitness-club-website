'use client'

import { useState } from 'react'
import { Activity, Droplets, Flame } from 'lucide-react'
import { TextReveal } from '@/components/site/reveal'

type Tab = 'bmi' | 'water' | 'calories'

const tabs: { id: Tab; label: string; icon: typeof Activity }[] = [
  { id: 'bmi', label: 'ИМТ', icon: Activity },
  { id: 'water', label: 'Норма воды', icon: Droplets },
  { id: 'calories', label: 'Сожжённые калории', icon: Flame },
]

export function FitnessLab() {
  const [tab, setTab] = useState<Tab>('bmi')

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">Лаборатория</p>
        <TextReveal
          text="Знай свои цифры"
          className="mt-3 font-display text-5xl uppercase leading-[0.95] tracking-tight md:text-7xl"
        />
        <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
          Три быстрых калькулятора, которыми наши тренеры пользуются на каждой оценке.
          Это лишь ориентиры — настоящие цифры куются в зале.
        </p>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Фитнес-калькуляторы">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-widest transition-colors ${
                tab === id
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border text-muted-foreground hover:border-primary hover:text-primary'
              }`}
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6 border border-border bg-card p-6 md:p-10">
          {tab === 'bmi' && <BmiCalculator />}
          {tab === 'water' && <WaterCalculator />}
          {tab === 'calories' && <CaloriesCalculator />}
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  value,
  onChange,
  min,
  max,
  unit,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  min: number
  max: number
  unit: string
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="flex items-baseline justify-between text-sm font-bold uppercase tracking-widest">
        {label}
        <span className="font-display text-2xl text-primary">
          {value}
          <span className="text-sm text-muted-foreground"> {unit}</span>
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none bg-muted accent-[var(--primary)]"
      />
    </label>
  )
}

function ResultPanel({ value, unit, label, note }: { value: string; unit: string; label: string; note: string }) {
  return (
    <div className="flex flex-col justify-center border border-primary bg-background p-8 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-2 font-display text-7xl text-primary" aria-live="polite">
        {value}
        <span className="text-2xl text-foreground"> {unit}</span>
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{note}</p>
    </div>
  )
}

function BmiCalculator() {
  const [height, setHeight] = useState(178)
  const [weight, setWeight] = useState(82)
  const bmi = weight / Math.pow(height / 100, 2)
  const category =
    bmi < 18.5 ? 'Дефицит массы — пора есть и поднимать железо.' :
    bmi < 25 ? 'Норма — теперь построй на этом что-то серьёзное.' :
    bmi < 30 ? 'Избыток массы — или серьёзная мускулатура. ИМТ не различает.' :
    'Высокий ИМТ — запишись на оценку, и мы составим план.'

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <div className="flex flex-col justify-center gap-8">
        <Field label="Рост" value={height} onChange={setHeight} min={140} max={220} unit="см" />
        <Field label="Вес" value={weight} onChange={setWeight} min={40} max={180} unit="кг" />
      </div>
      <ResultPanel value={bmi.toFixed(1)} unit="ИМТ" label="Индекс массы тела" note={category} />
    </div>
  )
}

function WaterCalculator() {
  const [weight, setWeight] = useState(82)
  const [training, setTraining] = useState(60)
  const liters = weight * 0.033 + (training / 30) * 0.35

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <div className="flex flex-col justify-center gap-8">
        <Field label="Вес" value={weight} onChange={setWeight} min={40} max={180} unit="кг" />
        <Field label="Тренировки в день" value={training} onChange={setTraining} min={0} max={240} unit="мин" />
      </div>
      <ResultPanel
        value={liters.toFixed(1)}
        unit="л / день"
        label="Дневная норма воды"
        note="Примерно 33 мл на кг массы тела плюс ~350 мл за каждые 30 минут тяжёлой тренировки."
      />
    </div>
  )
}

const activities = [
  { label: 'Пауэрлифтинг', met: 6 },
  { label: 'HIIT', met: 10 },
  { label: 'Бокс', met: 9 },
  { label: 'Сайкл', met: 8.5 },
  { label: 'Мобильность', met: 3 },
]

function CaloriesCalculator() {
  const [weight, setWeight] = useState(82)
  const [duration, setDuration] = useState(60)
  const [activity, setActivity] = useState(activities[1])
  const kcal = Math.round((activity.met * 3.5 * weight) / 200 * duration)

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <div className="flex flex-col justify-center gap-8">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Тип активности">
          {activities.map((a) => (
            <button
              key={a.label}
              type="button"
              aria-pressed={activity.label === a.label}
              onClick={() => setActivity(a)}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                activity.label === a.label
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border text-muted-foreground hover:border-primary hover:text-primary'
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
        <Field label="Вес" value={weight} onChange={setWeight} min={40} max={180} unit="кг" />
        <Field label="Длительность" value={duration} onChange={setDuration} min={10} max={180} unit="мин" />
      </div>
      <ResultPanel
        value={kcal.toLocaleString('ru-RU')}
        unit="ккал"
        label={`${activity.label} — примерный расход`}
        note="Расчёт по значениям MET. Реальный расход зависит от интенсивности, подготовки и того, сколько ты оставишь в зале."
      />
    </div>
  )
}
