'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Send } from 'lucide-react'

const goals = ['Стать сильнее', 'Сбросить жир', 'Набрать массу', 'Научиться драться', 'Соревноваться', 'Просто начать']

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const [goal, setGoal] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const next: Record<string, string> = {}
    if (!String(data.get('name') || '').trim()) next.name = 'Укажи имя.'
    const email = String(data.get('email') || '').trim()
    if (!email) next.email = 'Укажи email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Введи корректный email.'
    if (!String(data.get('message') || '').trim()) next.message = 'Напиши хоть что-нибудь.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-start gap-4 border border-primary bg-primary/5 p-10"
        role="status"
      >
        <span className="flex size-12 items-center justify-center bg-primary text-primary-foreground">
          <Check className="size-6" aria-hidden />
        </span>
        <h3 className="font-display text-4xl uppercase tracking-tight">Сообщение получено</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Тренер ответит в течение 24 часов. А пока помни: первая тренировка бесплатна — заходи в любое рабочее время
          и скажи на ресепшене, что тебя прислал квартал.
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Имя
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className="border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
            placeholder="Твоё имя"
          />
          {errors.name && (
            <p id="name-error" className="text-xs text-primary">
              {errors.name}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className="border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-primary">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Твоя цель</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {goals.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGoal(goal === g ? null : g)}
              aria-pressed={goal === g}
              className={`border px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-colors ${
                goal === g
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Сообщение
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className="resize-none border border-border bg-card px-4 py-3 text-sm leading-relaxed outline-none transition-colors focus:border-primary"
          placeholder="Где ты сейчас и куда хочешь прийти?"
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-primary">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        data-cursor="hover"
        className="flex items-center justify-center gap-2 bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
      >
        Отправить <Send className="size-4" aria-hidden />
      </button>
    </form>
  )
}
