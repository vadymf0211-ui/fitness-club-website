import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { ScheduleBoard } from "@/components/schedule/schedule-board"
import { Cta } from "@/components/home/cta"

export const metadata: Metadata = {
  title: "Расписание — IRON DISTRICT",
  description:
    "36 занятий в неделю: сила, выносливость, единоборства, атлетизм и мобильность. Найди свою тренировку и забронируй место.",
}

export default function SchedulePage() {
  return (
    <>
      <PageHero
        eyebrow="Расписание"
        title="36 тренировок. Ноль оправданий."
        description="Сила, выносливость, единоборства, атлетизм, мобильность — каждый день недели. Фильтруй по дню и дисциплине и бронируй место."
      />
      <ScheduleBoard />
      <Cta />
    </>
  )
}
