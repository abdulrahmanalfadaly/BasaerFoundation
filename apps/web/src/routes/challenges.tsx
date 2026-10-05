import { createFileRoute, Link } from '@tanstack/react-router'
import Image from '@/components/Image'
import { site } from '@/lib/site'
import { stats } from '@/lib/home'
import {
  challengesCta,
  challengesIntro,
  digital,
  reports,
  risks,
  shahrouri,
} from '@/lib/challenges'
import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { Counter } from '@/components/Counter'
import { Squiggle } from '@/components/Squiggle'
import { ValueIcon } from '@/components/icons-values'

export const Route = createFileRoute('/challenges')({
  component: ChallengesPage,
  head: () => ({
    meta: [
      { title: 'التحديات | هيئة بصائر العالمية' },
      {
        name: 'description',
        content:
          'واقع الإلحاد المعاصر بالأرقام: الإحصائيات، أوجه الخطورة الثمانية، الفتنة الشحرورية، والإلحاد الرقمي في الجيل الصاعد.',
      },
      { property: 'og:title', content: 'التحديات | هيئة بصائر العالمية' },
      {
        property: 'og:description',
        content:
          'واقع الإلحاد المعاصر بالأرقام: الإحصائيات، أوجه الخطورة الثمانية، الفتنة الشحرورية، والإلحاد الرقمي في الجيل الصاعد.',
      },
    ],
  }),
})

const circleTone = {
  primary: 'bg-primary',
  gold: 'bg-gold',
  ink: 'bg-ink-soft',
} as const

function SplitFeature({
  section,
  reversed = false,
  className = '',
}: {
  section: typeof shahrouri
  reversed?: boolean
  className?: string
}) {
  return (
    <section id={section.id} className={`py-24 ${className}`}>
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-14 px-4 lg:grid-cols-2">
        <Reveal className={reversed ? 'lg:order-2' : undefined}>
          <div className="relative">
            <div className="grid grid-cols-2 items-end gap-4">
              <Image
                src={section.images[0]}
                alt=""
                width={400}
                height={480}
                className="rounded-2xl object-cover"
              />
              <Image
                src={section.images[1]}
                alt=""
                width={400}
                height={360}
                className="mb-10 rounded-2xl object-cover"
              />
            </div>
            <div className="absolute bottom-4 start-6 flex items-center gap-3 rounded-xl bg-gold px-6 py-4 text-white shadow-lg">
              <span className="font-heading text-4xl font-bold">
                <Counter end={section.badge.value} duration={1000} />
                {section.badge.suffix}
              </span>
              <span className="text-sm leading-tight">
                {section.badge.label}
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className={reversed ? 'lg:order-1' : undefined}>
          <h5 className="mb-3 font-heading text-base font-semibold text-gold">
            {section.subtitle}
          </h5>
          <h3 className="mb-6 text-3xl leading-snug md:text-4xl">
            {!section.highlightFirst && <>{section.titleRest} </>}
            <span className="relative inline-block text-primary">
              {section.titleHighlight}
              <Squiggle />
            </span>
            {section.highlightFirst && <> {section.titleRest}</>}
          </h3>
          <p className="mb-9 leading-relaxed">{section.text}</p>
          <ul className="space-y-5">
            {section.items.map((item) => (
              <li key={item.title} className="flex items-start gap-4">
                <ValueIcon
                  name={section.listIcon}
                  className="mt-1 size-6 shrink-0 text-gold"
                />
                <div>
                  <h5 className="mb-0.5 text-base">{item.title}</h5>
                  <p className="text-sm">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

function ChallengesPage() {
  return (
    <main>
      <PageHeader title="التحديات" image="/img/page/header-challenges.jpg" />

      {/* scale of the challenge */}
      <section className="py-20">
        <Reveal className="mx-auto w-full max-w-4xl px-4 text-center">
          <h5 className="mb-4 font-heading text-base font-semibold text-gold">
            {challengesIntro.subtitle}
          </h5>
          <h2 className="mb-6 text-2xl leading-relaxed md:text-4xl md:leading-normal">
            {challengesIntro.statementStart}{' '}
            <span className="text-gold">
              {challengesIntro.statementEmphasis}
            </span>
          </h2>
          <p className="text-lg leading-loose">{challengesIntro.text}</p>
        </Reveal>
      </section>

      {/* stats */}
      <section id="stats" className="bg-cream py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-12 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              الإحصائيات
            </h5>
            <h3 className="text-3xl md:text-4xl">
              أرقام موثّقة عن واقع الإلحاد
            </h3>
          </Reveal>
          <Reveal delay={100}>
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

      {/* eight risks */}
      <section id="risks" className="py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-14 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              أوجه الخطورة
            </h5>
            <h3 className="text-3xl md:text-4xl">ثمانية أوجه تتقدّم وتتشكّل</h3>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {risks.map((risk, i) => (
              <Reveal
                key={risk.title}
                delay={Math.min(i % 4, 3) * 100}
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-line bg-white p-8 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1">
                  <span
                    className={`mx-auto mb-5 flex size-16 items-center justify-center rounded-full text-white ${circleTone[risk.tone]}`}
                  >
                    <ValueIcon name={risk.icon} className="size-7" />
                  </span>
                  <h4 className="mb-2.5 text-lg leading-snug">{risk.title}</h4>
                  <p className="text-sm leading-relaxed">{risk.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SplitFeature section={shahrouri} className="bg-cream" />
      <SplitFeature section={digital} reversed />

      {/* reports */}
      <section id="reports" className="bg-cream py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              رصد دقيق وتحليل دوري
            </h5>
            <h3 className="text-3xl md:text-4xl">
              تقارير وتحليلات{' '}
              <span className="relative inline-block text-primary">
                الظاهرة
                <Squiggle className="text-ink" />
              </span>
            </h3>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {reports.map((report, i) => (
              <Reveal key={report.title} delay={i * 100}>
                <Link
                  to="/coming-soon"
                  className="group block overflow-hidden rounded-2xl bg-white text-center shadow-sm transition-shadow hover:shadow-lg"
                >
                  <span className="block overflow-hidden">
                    <Image
                      src="/img/page/report-thumb.jpg"
                      alt=""
                      width={400}
                      height={260}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="block p-7">
                    <span className="mb-3 inline-block rounded-full bg-gold/15 px-4 py-1 text-xs font-semibold text-gold">
                      {report.tag}
                    </span>
                    <h4 className="mb-4 text-lg leading-snug transition-colors group-hover:text-gold">
                      {report.title}
                    </h4>
                    <span className="flex items-center justify-center gap-4 text-sm text-body">
                      {report.meta.map((m) => (
                        <span key={m}>{m}</span>
                      ))}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="bg-primary py-20">
        <Reveal className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-8 px-4">
          <div className="max-w-2xl">
            <h3 className="mb-3 text-3xl text-white md:text-4xl">
              {challengesCta.title}
            </h3>
            <p className="text-white/80">{challengesCta.text}</p>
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
