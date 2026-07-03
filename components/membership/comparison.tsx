import { Check, Minus } from 'lucide-react'
import { comparisonRows, plans } from '@/lib/data'
import { FadeIn } from '@/components/site/reveal'

export function Comparison() {
  return (
    <section className="border-t border-border bg-card/50 py-24" aria-label="Сравнение планов">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Бок о бок</p>
          <h2 className="mt-3 font-display text-5xl uppercase tracking-tight text-balance md:text-6xl">
            Сравни арсенал
          </h2>
        </FadeIn>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <caption className="sr-only">Сравнение возможностей всех планов абонементов</caption>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-4 pr-4 text-left text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Возможность
                </th>
                {plans.map((p) => (
                  <th
                    key={p.name}
                    scope="col"
                    className={`px-4 py-4 text-center font-display text-xl uppercase tracking-tight ${p.featured ? 'text-primary' : ''}`}
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="border-b border-border/60 transition-colors hover:bg-primary/5">
                  <th scope="row" className="py-4 pr-4 text-left font-medium text-muted-foreground">
                    {row.feature}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={`${row.feature}-${plans[i].name}`} className="px-4 py-4 text-center">
                      {v === true ? (
                        <Check className="mx-auto size-4 text-primary" aria-label="Включено" />
                      ) : v === false ? (
                        <Minus className="mx-auto size-4 text-muted-foreground/40" aria-label="Не включено" />
                      ) : (
                        <span className="text-foreground">{v}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
