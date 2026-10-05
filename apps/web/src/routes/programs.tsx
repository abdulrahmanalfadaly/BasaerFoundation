import { createFileRoute } from '@tanstack/react-router'
import { site } from '@/lib/site'
import {
  programsCta,
  programsIntro,
  programStats,
  timeline,
  units,
} from '@/lib/programs'
import type { Tone } from '@/lib/programs'
import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { Counter } from '@/components/Counter'
import { ValueIcon } from '@/components/icons-values'

export const Route = createFileRoute('/programs')({
  component: ProgramsPage,
  head: () => ({
    meta: [
      { title: 'البرامج | هيئة بصائر العالمية' },
      {
        name: 'description',
        content:
          'منظومة برامج هيئة بصائر العالمية: خمس وحدات برامجية وخطة تنفيذية على ثلاثة مديات لمواجهة الإلحاد ومساندة الشباب.',
      },
      { property: 'og:title', content: 'البرامج | هيئة بصائر العالمية' },
      {
        property: 'og:description',
        content:
          'منظومة برامج هيئة بصائر العالمية: خمس وحدات برامجية وخطة تنفيذية على ثلاثة مديات لمواجهة الإلحاد ومساندة الشباب.',
      },
    ],
  }),
})

const circleTone: Record<Tone, string> = {
  primary: 'bg-primary',
  gold: 'bg-gold',
  ink: 'bg-ink-soft',
}

const cardTone: Record<
  Tone,
  { border: string; badge: string; number: string; check: string }
> = {
  primary: {
    border: 'border-t-primary',
    badge: 'bg-primary/10 text-primary',
    number: 'text-primary',
    check: 'text-primary',
  },
  gold: {
    border: 'border-t-gold',
    badge: 'bg-gold/15 text-gold',
    number: 'text-gold',
    check: 'text-gold',
  },
  ink: {
    border: 'border-t-ink-soft',
    badge: 'bg-ink/10 text-ink-soft',
    number: 'text-ink-soft',
    check: 'text-ink-soft',
  },
}

function ProgramsPage() {
  return (
    <main>
      <PageHeader title="البرامج" image="/img/page/header-programs.jpg" />

      {/* intro */}
      <section className="bg-cream py-20">
        <Reveal className="mx-auto w-full max-w-4xl px-4 text-center">
          <h5 className="mb-4 font-heading text-base font-semibold text-gold">
            {programsIntro.subtitle}
          </h5>
          <h2 className="mb-6 text-2xl leading-relaxed md:text-4xl md:leading-normal">
            {programsIntro.statement}
          </h2>
          <p className="text-lg leading-loose">{programsIntro.text}</p>
        </Reveal>
      </section>

      {/* five program units */}
      <section id="units" className="py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-14 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              الوحدات البرامجية
            </h5>
            <h3 className="text-3xl md:text-4xl">خمس وحدات تخدم رسالة واحدة</h3>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {units.map((unit, i) => (
              <Reveal
                key={unit.id}
                delay={Math.min(i, 3) * 100}
                className="h-full"
              >
                <div
                  id={unit.id}
                  className="h-full rounded-2xl border border-line bg-white p-10 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1"
                >
                  <span
                    className={`mx-auto mb-6 flex size-20 items-center justify-center rounded-full text-white ${circleTone[unit.tone]}`}
                  >
                    <ValueIcon name={unit.icon} className="size-9" />
                  </span>
                  <h4 className="mb-3 text-xl">{unit.title}</h4>
                  <p className="leading-relaxed">{unit.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* three-horizon plan */}
      <section id="timeline" className="bg-cream py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-14 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              الخطة التنفيذية
            </h5>
            <h3 className="text-3xl md:text-4xl">برامجنا على ثلاثة مديات</h3>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            {timeline.map((phase, i) => {
              const tone = cardTone[phase.tone]
              return (
                <Reveal key={phase.id} delay={i * 150} className="h-full">
                  <div
                    id={phase.id}
                    className={`relative h-full overflow-hidden rounded-2xl border-t-[6px] bg-white p-10 shadow-sm ${tone.border}`}
                  >
                    <span
                      aria-hidden
                      className={`absolute end-6 top-5 font-heading text-8xl font-bold opacity-[0.08] ${tone.number}`}
                    >
                      {phase.number}
                    </span>
                    <span
                      className={`mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${tone.badge}`}
                    >
                      <ValueIcon name={phase.badgeIcon} className="size-4" />
                      {phase.badge}
                    </span>
                    <h4 className="mb-5 text-2xl">{phase.title}</h4>
                    <ul className="divide-y divide-line">
                      {phase.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 py-3">
                          <ValueIcon
                            name="check"
                            className={`mt-1 size-4 shrink-0 ${tone.check}`}
                          />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal>
            <div className="grid gap-10 rounded-2xl bg-primary px-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
              {programStats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <h3 className="mb-2 font-heading text-5xl font-bold text-gold">
                    <Counter end={stat.value} />
                    {stat.suffix}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/85">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* cta */}
      <section className="bg-primary py-20">
        <Reveal className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-8 px-4">
          <div className="max-w-2xl">
            <h3 className="mb-3 text-3xl text-white md:text-4xl">
              {programsCta.title}
            </h3>
            <p className="text-white/80">{programsCta.text}</p>
          </div>
          <a
            href={site.whatsapp}
            className="rounded-md bg-white px-8 py-4 font-heading font-semibold text-primary transition-colors hover:bg-gold hover:text-white"
          >
            تواصل الآن
          </a>
        </Reveal>
      </section>
    </main>
  )
}
