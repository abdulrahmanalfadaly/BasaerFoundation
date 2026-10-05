import { createFileRoute } from '@tanstack/react-router'
import Image from '@/components/Image'
import { site } from '@/lib/site'
import {
  aboutCta,
  board,
  intro,
  sevenValues,
  structure,
  trustees,
  visionMissionValues,
} from '@/lib/about'
import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { Squiggle } from '@/components/Squiggle'
import { ValueIcon } from '@/components/icons-values'
import { PlayIcon } from '@/components/icons'

export const Route = createFileRoute('/about')({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: 'عن بصائر | هيئة بصائر العالمية' },
      {
        name: 'description',
        content:
          'تعرف على هيئة بصائر العالمية: رؤيتها ورسالتها وقيمها، مجلس الأمناء، مجلس الإدارة، والهيكل التنظيمي.',
      },
      { property: 'og:title', content: 'عن بصائر | هيئة بصائر العالمية' },
      {
        property: 'og:description',
        content:
          'تعرف على هيئة بصائر العالمية: رؤيتها ورسالتها وقيمها، مجلس الأمناء، مجلس الإدارة، والهيكل التنظيمي.',
      },
    ],
  }),
})

const cardTone = {
  primary: 'bg-primary',
  gold: 'bg-gold',
  ink: 'bg-ink-soft',
} as const

function TeamGrid({
  section,
  id,
  className = '',
}: {
  section: typeof trustees
  id: string
  className?: string
}) {
  return (
    <section id={id} className={`py-16 ${className}`}>
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <Reveal className="mb-10">
          <h5 className="mb-2 font-heading text-base font-semibold text-gold">
            {section.subtitle}
          </h5>
          <h3 className="text-3xl md:text-4xl">
            <span className="relative inline-block">
              {section.title}
              <Squiggle />
            </span>
          </h3>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* keyed by role+index: role alone is not unique, three trustees share "عضو" */}
          {section.members.map((member, i) => (
            <Reveal key={`${member.role}-${i}`} delay={i * 100}>
              <div className="overflow-hidden rounded-2xl bg-white text-center shadow-sm">
                <div className="flex h-52 items-end justify-center bg-cream-2">
                  <Image
                    src={member.image}
                    alt=""
                    width={180}
                    height={200}
                    className="max-h-48 w-auto object-contain"
                  />
                </div>
                <div className="p-5">
                  <h4 className="mb-1 text-lg">{member.name}</h4>
                  <span className="text-sm text-gold">{member.role}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <main>
      <PageHeader title="عن بصائر" image="/img/page/header-about.jpg" />

      {/* intro statement */}
      <section id="who" className="bg-cream py-20">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal>
            <h5 className="mb-4 font-heading text-base font-semibold text-gold">
              {intro.subtitle}
            </h5>
            <h2 className="mb-10 max-w-5xl text-2xl leading-relaxed md:text-4xl md:leading-normal">
              {intro.statement}
            </h2>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={site.whatsapp}
                className="rounded-md bg-primary px-8 py-4 font-heading font-semibold text-white transition-colors hover:bg-gold"
              >
                تواصل معنا
              </a>
              <a
                href={intro.videoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 font-semibold text-ink"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-gold/15 text-gold transition-colors group-hover:bg-gold group-hover:text-white">
                  <PlayIcon className="size-3.5 translate-x-px rtl:-translate-x-px" />
                </span>
                شاهد الفيديو
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* vision / mission / values */}
      <section id="vision" className="bg-cream pb-24 pt-8">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 font-heading text-base font-semibold text-gold">
              {visionMissionValues.eyebrow}
            </p>
            <h2 className="text-3xl leading-snug md:text-4xl">
              {visionMissionValues.title}
            </h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {visionMissionValues.cards.map((card, i) => (
              <Reveal key={card.title} delay={i * 150} className="h-full">
                <div className="h-full rounded-2xl bg-white p-10 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1">
                  <span
                    className={`mx-auto mb-6 flex size-20 items-center justify-center rounded-full text-white ${cardTone[card.tone]}`}
                  >
                    <ValueIcon name={card.icon} className="size-9" />
                  </span>
                  <h4 className="mb-3 text-2xl">{card.title}</h4>
                  <p className="leading-relaxed">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* seven values */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-12 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              قيمنا السبع
            </h5>
            <h3 className="text-3xl md:text-4xl">المبادئ التي نعمل بها</h3>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative overflow-hidden rounded-2xl bg-primary px-8 py-12">
              <Image
                src="/img/page/values-bg.jpg"
                alt=""
                fill
                sizes="1200px"
                className="object-cover opacity-15"
              />
              <ul className="relative grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {sevenValues.map((value) => (
                  <li key={value.title} className="flex items-center gap-4">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white/10 text-gold ring-1 ring-white/20">
                      <ValueIcon name={value.icon} className="size-7" />
                    </span>
                    <div>
                      <h4 className="mb-0.5 text-lg text-white">
                        {value.title}
                      </h4>
                      <span className="text-sm text-white/65">{value.tag}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <TeamGrid section={trustees} id="members" className="bg-cream" />
      <TeamGrid section={board} id="management" />

      {/* organizational structure */}
      <section id="structure" className="bg-cream py-24">
        <div className="mx-auto grid w-full max-w-[1200px] gap-14 px-4 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <h5 className="mb-2 font-heading text-base font-semibold text-gold">
                {structure.subtitle}
              </h5>
              <h3 className="mb-4 text-3xl md:text-4xl">{structure.title}</h3>
              <p className="mb-8 leading-relaxed">{structure.text}</p>
              <Image
                src={structure.image}
                alt=""
                width={400}
                height={400}
                className="hidden w-full max-w-xs rounded-2xl lg:block"
              />
            </div>
          </Reveal>
          <div className="space-y-4">
            {structure.units.map((unit, i) => (
              <Reveal key={unit.title} delay={Math.min(i, 3) * 80}>
                <div className="flex items-start gap-5 rounded-2xl bg-white p-7 shadow-sm">
                  <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full bg-gold/15 font-heading text-lg font-bold text-gold">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="mb-1.5 text-xl">{unit.title}</h4>
                    <p className="text-sm leading-relaxed">{unit.text}</p>
                  </div>
                </div>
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
              {aboutCta.title}
            </h3>
            <p className="text-white/80">{aboutCta.text}</p>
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
