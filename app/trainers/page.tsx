import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { TrainersGrid } from "@/components/trainers/trainers-grid"
import { Cta } from "@/components/home/cta"

export const metadata: Metadata = {
  title: "Тренеры — IRON DISTRICT",
  description:
    "Познакомься с 12 тренерами IRON DISTRICT. Пауэрлифтинг, HIIT, бокс, тяжёлая атлетика, мобильность и не только.",
}

export default function TrainersPage() {
  return (
    <>
      <PageHero
        eyebrow="Тренеры"
        title="Тебя тренируют лучшие"
        description="Двенадцать специалистов. Ноль коротких путей. Каждый тренер IRON DISTRICT сертифицирован, проверен в деле и одержим твоим прогрессом."
      />
      <TrainersGrid />
      <Cta />
    </>
  )
}
