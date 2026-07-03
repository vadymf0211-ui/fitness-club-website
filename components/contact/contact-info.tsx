import { Clock, Mail, MapPin, Phone } from 'lucide-react'

const hours = [
  { days: 'Пн — Пт', staffed: '05:30 — 22:00' },
  { days: 'Сб — Вс', staffed: '07:00 — 20:00' },
  { days: 'Участники', staffed: '24/7 по карте' },
]

export function ContactInfo() {
  return (
    <aside className="flex flex-col gap-8">
      <div className="relative overflow-hidden border border-border bg-card">
        <div
          className="flex aspect-[4/3] items-center justify-center bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--color-primary)_12%,transparent),transparent_70%)]"
          role="img"
          aria-label="Карта с расположением IRON DISTRICT: ул. Кузнечная, 44, Промышленный квартал"
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="flex size-12 items-center justify-center border border-primary text-primary">
              <MapPin className="size-6" aria-hidden />
            </span>
            <p className="font-display text-2xl uppercase tracking-tight">ул. Кузнечная, 44</p>
            <p className="text-sm text-muted-foreground">Промышленный квартал, район 9</p>
          </div>
        </div>
        <div className="grid grid-cols-1 divide-y divide-border border-t border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <a
            href="tel:+15550440944"
            className="flex items-center gap-3 p-4 text-sm transition-colors hover:bg-primary/5 hover:text-primary"
          >
            <Phone className="size-4 text-primary" aria-hidden />
            (555) 044-0944
          </a>
          <a
            href="mailto:forge@irondistrict.gym"
            className="flex items-center gap-3 p-4 text-sm transition-colors hover:bg-primary/5 hover:text-primary"
          >
            <Mail className="size-4 text-primary" aria-hidden />
            forge@irondistrict.gym
          </a>
        </div>
      </div>

      <div className="border border-border bg-card p-6">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
          <Clock className="size-3.5" aria-hidden /> Часы работы
        </p>
        <ul className="mt-4 flex flex-col divide-y divide-border text-sm">
          {hours.map((h) => (
            <li key={h.days} className="flex items-center justify-between py-2.5">
              <span className="font-bold uppercase tracking-wide text-muted-foreground">{h.days}</span>
              <span className="font-display text-lg text-foreground">{h.staffed}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
