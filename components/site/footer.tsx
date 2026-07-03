import Link from 'next/link'
import { Marquee } from '@/components/site/marquee'

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="border-b border-border py-8">
        <Marquee
          items={['Без коротких путей', 'Iron District', 'Заслужи это', 'Тренируйся жёстко', 'Без оправданий']}
          duration={40}
          outlined
        />
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <p className="font-display text-4xl uppercase tracking-tight">
            Iron<span className="text-primary">District</span>
          </p>
          <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
            Клуб силовой и функциональной подготовки для тех, кто относится к тренировкам серьёзно.
            1 200 м² железа в самом сердце квартала. Открыто 24/7.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { short: 'IG', label: 'Instagram' },
              { short: 'YT', label: 'YouTube' },
              { short: 'X', label: 'X (Twitter)' },
            ].map(({ short, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex size-10 items-center justify-center border border-border font-display text-sm tracking-tight transition-colors hover:border-primary hover:text-primary"
              >
                <span aria-hidden>{short}</span>
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Разделы</p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {[
              { href: '/', label: 'Главная' },
              { href: '/trainers', label: 'Тренеры' },
              { href: '/membership', label: 'Абонементы' },
              { href: '/schedule', label: 'Расписание' },
              { href: '/contact', label: 'Контакты' },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted-foreground transition-colors hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Квартал</p>
          <ul className="mt-4 flex flex-col gap-2.5 text-muted-foreground">
            <li>ул. Кузнечная, 447</li>
            <li>Железный квартал</li>
            <li>
              <a href="tel:+15550147766" className="transition-colors hover:text-primary">
                (555) 014-7766
              </a>
            </li>
            <li>
              <a href="mailto:train@irondistrict.club" className="transition-colors hover:text-primary">
                train@irondistrict.club
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs uppercase tracking-widest text-muted-foreground md:flex-row md:items-center md:px-8">
          <p>&copy; {new Date().getFullYear()} Iron District. Все права защищены.</p>
          <p>
            Псст&hellip; попробуй код Konami. <span className="text-primary">&uarr;&uarr;&darr;&darr;&larr;&rarr;&larr;&rarr;BA</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
