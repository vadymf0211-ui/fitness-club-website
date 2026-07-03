import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"
import { FaqList } from "@/components/site/faq-list"
import { FadeIn } from "@/components/site/reveal"

export const metadata: Metadata = {
  title: "Контакты — IRON DISTRICT",
  description:
    "Приходи в IRON DISTRICT на ул. Кузнечную, 44, звони или пиши. Первая тренировка бесплатно.",
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title="Заходи или напиши"
        description="Первая тренировка всегда бесплатна. Отправь сообщение, позвони на ресепшен или просто приходи с кроссовками и настроем."
      />
      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 pb-24 md:px-8 lg:grid-cols-[1.2fr_1fr]">
        <FadeIn>
          <ContactForm />
        </FadeIn>
        <FadeIn delay={0.15}>
          <ContactInfo />
        </FadeIn>
      </section>
      <section className="border-t border-border bg-card/50 py-24" aria-label="Частые вопросы">
        <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Ответы</p>
            <h2 className="mt-3 font-display text-5xl uppercase tracking-tight text-balance md:text-6xl">
              Частые вопросы
            </h2>
          </FadeIn>
          <div className="mt-10">
            <FaqList />
          </div>
        </div>
      </section>
    </>
  )
}
