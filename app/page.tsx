import { Hero } from '@/components/home/hero'
import { Marquee } from '@/components/site/marquee'
import { Features } from '@/components/home/features'
import { MembershipPreview } from '@/components/home/membership-preview'
import { TrainersPreview } from '@/components/home/trainers-preview'
import { SuccessStories } from '@/components/home/success-stories'
import { Gallery } from '@/components/home/gallery'
import { WeeklyClasses } from '@/components/home/weekly-classes'
import { FitnessLab } from '@/components/tools/fitness-lab'
import { FaqList } from '@/components/site/faq-list'
import { Cta } from '@/components/home/cta'
import { TextReveal } from '@/components/site/reveal'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <div className="border-y border-border py-6">
        <Marquee
          items={['Сила', 'Выносливость', 'Единоборства', 'Восстановление', 'Атлетизм']}
          duration={26}
          outlined
        />
      </div>
      <Features />
      <MembershipPreview />
      <TrainersPreview />
      <SuccessStories />
      <Gallery />
      <WeeklyClasses />
      <FitnessLab />
      <section className="border-t border-border py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">FAQ</p>
              <TextReveal
                text="Вопросы перед стартом"
                className="mt-3 text-balance font-display text-4xl uppercase leading-[0.95] tracking-tight md:text-6xl"
              />
            </div>
            <FaqList limit={4} />
          </div>
        </div>
      </section>
      <Cta />
    </main>
  )
}
