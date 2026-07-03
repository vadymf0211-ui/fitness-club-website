import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { Pricing } from "@/components/membership/pricing"
import { Comparison } from "@/components/membership/comparison"
import { FaqList } from "@/components/site/faq-list"
import { Cta } from "@/components/home/cta"
import { FadeIn } from "@/components/site/reveal"

export const metadata: Metadata = {
  title: "Абонементы — IRON DISTRICT",
  description:
    "Четыре плана, один стандарт. Выбери месячный, квартальный, годовой или VIP-абонемент в IRON DISTRICT.",
}

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Абонементы"
        title="Плати за железо, а не за мишуру"
        description="Никаких игр при оформлении. Никаких скрытых платежей. Выбери план, отсканируй пропуск и вставай под штангу. Отменяй или замораживай, когда жизнь того требует."
      />
      <Pricing />
      <Comparison />
      <section className="mx-auto w-full max-w-4xl px-4 py-24 md:px-8" aria-label="Вопросы об абонементах">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Вопросы</p>
          <h2 className="mt-3 font-display text-5xl uppercase tracking-tight text-balance md:text-6xl">
            Перед тем как решиться
          </h2>
        </FadeIn>
        <div className="mt-10">
          <FaqList />
        </div>
      </section>
      <Cta />
    </>
  )
}
