import { stats } from '@/lib/home'
import { Counter } from '@/components/Counter'
import { Reveal } from '@/components/Reveal'

export function Stats() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <Reveal>
          <div className="grid gap-10 rounded-2xl bg-primary px-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <h3 className="mb-2 font-heading text-5xl font-bold text-gold">
                  <Counter end={stat.value} />
                  {stat.suffix}
                </h3>
                <p className="text-sm leading-relaxed text-white/85">
                  {stat.label}
                  <br />
                  <small className="text-white/55">{stat.source}</small>
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
