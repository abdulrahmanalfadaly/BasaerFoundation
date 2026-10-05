import { createFileRoute, Link } from '@tanstack/react-router'
import Image from '@/components/Image'
import { site } from '@/lib/site'
import {
  analyses,
  annualReports,
  indicators,
  methodology,
  observatoryCta,
  observatoryIntro,
  observatoryStats,
} from '@/lib/observatory'
import type { IndicatorTone } from '@/lib/observatory'
import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { Counter } from '@/components/Counter'
import { Squiggle } from '@/components/Squiggle'
import { ValueIcon } from '@/components/icons-values'

export const Route = createFileRoute('/observatory')({
  component: ObservatoryPage,
  head: () => ({
    meta: [
      { title: 'المرصد | هيئة بصائر العالمية' },
      {
        name: 'description',
        content:
          'مرصد بصائر العالمي: مؤشرات الإلحاد، التقارير السنوية، والتحليلات الدورية — رصد منهجي لصنّاع القرار والباحثين.',
      },
      { property: 'og:title', content: 'المرصد | هيئة بصائر العالمية' },
      {
        property: 'og:description',
        content:
          'مرصد بصائر العالمي: مؤشرات الإلحاد، التقارير السنوية، والتحليلات الدورية — رصد منهجي لصنّاع القرار والباحثين.',
      },
    ],
  }),
})

const indicatorTone: Record<
  IndicatorTone,
  { border: string; iconBox: string; value: string; bar: string }
> = {
  gold: {
    border: 'border-s-gold',
    iconBox: 'bg-gold/15 text-gold',
    value: 'text-gold',
    bar: 'bg-gold',
  },
  primary: {
    border: 'border-s-primary',
    iconBox: 'bg-primary/10 text-primary',
    value: 'text-primary',
    bar: 'bg-primary',
  },
  ink: {
    border: 'border-s-ink-soft',
    iconBox: 'bg-ink/10 text-ink-soft',
    value: 'text-ink-soft',
    bar: 'bg-ink-soft',
  },
  muted: {
    border: 'border-s-body',
    iconBox: 'bg-body/10 text-body',
    value: 'text-body',
    bar: 'bg-gradient-to-l from-primary via-gold to-body',
  },
}

function ObservatoryPage() {
  return (
    <main>
      <PageHeader title="المرصد" image="/img/page/header-observatory.jpg" />

      {/* intro */}
      <section id="observatory" className="py-20">
        <Reveal className="mx-auto w-full max-w-4xl px-4 text-center">
          <h5 className="mb-4 font-heading text-base font-semibold text-gold">
            {observatoryIntro.subtitle}
          </h5>
          <h2 className="mb-6 text-2xl leading-relaxed md:text-4xl md:leading-normal">
            {observatoryIntro.statement}
          </h2>
          <p className="text-lg leading-loose">{observatoryIntro.text}</p>
        </Reveal>
      </section>

      {/* stats */}
      <section className="bg-cream py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-12 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              أرقام المرصد
            </h5>
            <h3 className="text-3xl md:text-4xl">رصد بالأرقام</h3>
          </Reveal>
          <Reveal delay={100}>
            <div className="grid gap-10 rounded-2xl bg-primary px-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
              {observatoryStats.map((stat) => (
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

      {/* four indicators */}
      <section id="indicators" className="py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-14 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              مؤشرات الإلحاد
            </h5>
            <h3 className="text-3xl md:text-4xl">
              أربعة مؤشرات نتابعها باستمرار
            </h3>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            {indicators.map((indicator, i) => {
              const tone = indicatorTone[indicator.tone]
              return (
                <Reveal
                  key={indicator.title}
                  delay={(i % 2) * 100}
                  className="h-full"
                >
                  <div
                    className={`h-full rounded-2xl border-s-[6px] bg-white p-9 shadow-sm ${tone.border}`}
                  >
                    <div className="mb-6 flex items-center gap-5">
                      <span
                        className={`flex size-16 shrink-0 items-center justify-center rounded-xl ${tone.iconBox}`}
                      >
                        <ValueIcon name={indicator.icon} className="size-8" />
                      </span>
                      <div>
                        <h4 className="mb-0.5 text-2xl">{indicator.title}</h4>
                        <span className="text-sm text-body/80">
                          {indicator.subtitle}
                        </span>
                      </div>
                    </div>
                    <div className="mb-5">
                      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                        <span className="font-medium">
                          {indicator.metricLabel}
                        </span>
                        <span className={`font-bold ${tone.value}`}>
                          {indicator.metricValue}
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-cream-2">
                        <div
                          className={`h-full rounded-full ${tone.bar}`}
                          style={{ width: `${indicator.barPercent}%` }}
                        />
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed">{indicator.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* annual reports */}
      <section id="annual-reports" className="bg-cream py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              إصدارات سنوية
            </h5>
            <h3 className="text-3xl md:text-4xl">
              التقارير{' '}
              <span className="relative inline-block text-primary">
                السنوية
                <Squiggle className="text-ink" />
              </span>
            </h3>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {annualReports.map((report, i) => (
              <Reveal key={report.year} delay={i * 100}>
                <Link
                  to="/coming-soon"
                  className="group block overflow-hidden rounded-2xl bg-white text-center shadow-sm transition-shadow hover:shadow-lg"
                >
                  <span className="relative block overflow-hidden">
                    <Image
                      src="/img/page/report-annual.jpg"
                      alt=""
                      width={400}
                      height={260}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute end-4 top-4 rounded-md bg-primary px-3.5 py-1.5 text-sm font-semibold text-white">
                      {report.year}
                    </span>
                  </span>
                  <span className="block p-7">
                    <span className="mb-3 inline-block rounded-full bg-gold/15 px-4 py-1 text-xs font-semibold text-gold">
                      تقرير سنوي
                    </span>
                    <h4 className="mb-3 text-lg leading-snug transition-colors group-hover:text-gold">
                      {report.title}
                    </h4>
                    <span className="mb-4 block text-sm leading-relaxed text-body">
                      {report.text}
                    </span>
                    <span className="text-sm font-semibold text-primary">
                      {report.status}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* periodic analyses */}
      <section id="analyses" className="py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              رصد دقيق ومستمر
            </h5>
            <h3 className="text-3xl md:text-4xl">
              التحليلات{' '}
              <span className="relative inline-block text-primary">
                الدورية
                <Squiggle className="text-ink" />
              </span>
            </h3>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {analyses.map((item, i) => (
              <Reveal
                key={item.title}
                delay={Math.min(i, 3) * 80}
                className={item.wide ? 'lg:col-span-3' : 'lg:col-span-2'}
              >
                <div className="h-full rounded-2xl border border-line bg-white p-8 transition-shadow hover:shadow-md">
                  <div className="mb-4 flex items-center gap-3">
                    <ValueIcon name={item.icon} className="size-6 text-gold" />
                    <span className="text-sm font-medium text-body/80">
                      {item.tag}
                    </span>
                  </div>
                  <h4 className="mb-3 text-xl">{item.title}</h4>
                  <p className="text-sm leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* methodology */}
      <section className="bg-primary py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-14 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              منهجية المرصد
            </h5>
            <h3 className="text-3xl text-white md:text-4xl">كيف نرصد؟</h3>
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {methodology.map((step, i) => (
              <Reveal key={step.title} delay={i * 100} className="text-center">
                <span className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full border-2 border-gold/50 bg-white/10 text-gold">
                  <ValueIcon name={step.icon} className="size-8" />
                </span>
                <h5 className="mb-2 text-lg text-white">{step.title}</h5>
                <p className="text-sm leading-relaxed text-white/70">
                  {step.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="bg-cream py-20">
        <Reveal className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-8 px-4">
          <div className="max-w-2xl">
            <h3 className="mb-3 text-3xl md:text-4xl">
              {observatoryCta.title}
            </h3>
            <p>{observatoryCta.text}</p>
          </div>
          <a
            href={site.whatsapp}
            className="rounded-md bg-primary px-8 py-4 font-heading font-semibold text-white transition-colors hover:bg-gold"
          >
            {observatoryCta.buttonLabel}
          </a>
        </Reveal>
      </section>
    </main>
  )
}
