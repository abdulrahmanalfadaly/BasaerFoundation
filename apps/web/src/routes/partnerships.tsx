import { createFileRoute } from '@tanstack/react-router'
import { site } from '@/lib/site'
import {
  engage,
  offices,
  partnershipsCta,
  partnershipsIntro,
  relations,
} from '@/lib/partnerships'
import type { Tone } from '@/lib/programs'
import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { ContactForm } from '@/components/ContactForm'
import { ValueIcon } from '@/components/icons-values'
import { ArrowIcon, PhoneIcon, SocialGlyph } from '@/components/icons'

export const Route = createFileRoute('/partnerships')({
  component: PartnershipsPage,
  head: () => ({
    meta: [
      { title: 'الشراكات | هيئة بصائر العالمية' },
      {
        name: 'description',
        content:
          'العلاقات الدولية والتعاون الأكاديمي والمكاتب الإقليمية لهيئة بصائر العالمية — وطرق المشاركة: التطوع، التبرع، وصندوق الوقف.',
      },
      { property: 'og:title', content: 'الشراكات | هيئة بصائر العالمية' },
      {
        property: 'og:description',
        content:
          'العلاقات الدولية والتعاون الأكاديمي والمكاتب الإقليمية لهيئة بصائر العالمية — وطرق المشاركة: التطوع، التبرع، وصندوق الوقف.',
      },
    ],
  }),
})

const circleTone: Record<Tone, string> = {
  primary: 'bg-primary',
  gold: 'bg-gold',
  ink: 'bg-ink-soft',
}

const accentTone: Record<
  Tone,
  { border: string; iconBox: string; check: string }
> = {
  primary: {
    border: 'border-t-primary',
    iconBox: 'bg-primary/10 text-primary',
    check: 'text-primary',
  },
  gold: {
    border: 'border-t-gold',
    iconBox: 'bg-gold/15 text-gold',
    check: 'text-gold',
  },
  ink: {
    border: 'border-t-ink-soft',
    iconBox: 'bg-ink/10 text-ink-soft',
    check: 'text-ink-soft',
  },
}

function PartnershipsPage() {
  return (
    <main>
      <PageHeader title="الشراكات" image="/img/page/header-partnerships.jpg" />

      {/* intro */}
      <section className="bg-cream py-20">
        <Reveal className="mx-auto w-full max-w-4xl px-4 text-center">
          <h5 className="mb-4 font-heading text-base font-semibold text-gold">
            {partnershipsIntro.subtitle}
          </h5>
          <h2 className="mb-6 text-2xl leading-relaxed md:text-4xl md:leading-normal">
            {partnershipsIntro.statement}
          </h2>
          <p className="text-lg leading-loose">{partnershipsIntro.text}</p>
        </Reveal>
      </section>

      {/* international + academic */}
      <section className="py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-14 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              شراكات استراتيجية
            </h5>
            <h3 className="text-3xl md:text-4xl">
              العلاقات الدولية والتعاون الأكاديمي
            </h3>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            {relations.map((relation, i) => {
              const tone = accentTone[relation.tone]
              return (
                <Reveal key={relation.id} delay={i * 150} className="h-full">
                  <div
                    id={relation.id}
                    className={`h-full rounded-2xl border-t-[6px] bg-white p-10 shadow-sm ${tone.border}`}
                  >
                    <span
                      className={`mb-6 flex size-18 items-center justify-center rounded-xl ${tone.iconBox}`}
                    >
                      <ValueIcon name={relation.icon} className="size-9" />
                    </span>
                    <h4 className="mb-4 text-2xl">{relation.title}</h4>
                    <p className="mb-6 leading-relaxed">{relation.text}</p>
                    <ul className="divide-y divide-line">
                      {relation.items.map((item) => (
                        <li key={item} className="flex items-center gap-3 py-3">
                          <ValueIcon
                            name="checkDouble"
                            className={`size-4 shrink-0 ${tone.check}`}
                          />
                          <span className="text-sm">{item}</span>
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

      {/* regional offices */}
      <section id="offices" className="bg-cream py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              حضور عالمي
            </h5>
            <h3 className="mb-4 text-3xl md:text-4xl">المكاتب الإقليمية</h3>
            <p className="leading-relaxed">
              أربعة مكاتب إقليمية تربطنا بأبناء الأمة في كل قارة، وتنقل البرامج
              بلغات أهل كل منطقة.
            </p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((office, i) => (
              <Reveal key={office.name} delay={i * 100} className="h-full">
                <div className="h-full rounded-2xl bg-white p-9 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1">
                  <span
                    className={`mx-auto mb-5 flex size-20 items-center justify-center rounded-full text-white ${circleTone[office.tone]}`}
                  >
                    <ValueIcon name={office.icon} className="size-9" />
                  </span>
                  <span className="mb-2 block text-xs font-semibold tracking-wider text-gold">
                    مكتب إقليمي
                  </span>
                  <h4 className="mb-2.5 text-2xl">{office.name}</h4>
                  <p className="text-sm leading-relaxed">{office.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* volunteer / donate / endowment */}
      <section className="py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-14 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              كيف تشاركنا؟
            </h5>
            <h3 className="text-3xl md:text-4xl">
              ثلاث طرق للمساهمة في الرسالة
            </h3>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            {engage.map((card, i) => (
              <Reveal key={card.id} delay={i * 150} className="h-full">
                <div
                  id={card.id}
                  className={`relative h-full overflow-hidden rounded-2xl bg-gradient-to-bl p-10 text-white ${card.gradient}`}
                >
                  <span
                    aria-hidden
                    className="absolute -end-8 -top-8 size-36 rounded-full bg-white/5"
                  />
                  <div className="relative">
                    <span className="mb-6 flex size-18 items-center justify-center rounded-full bg-white/15">
                      <ValueIcon name={card.icon} className="size-8" />
                    </span>
                    <h4 className="mb-4 text-2xl text-white">{card.title}</h4>
                    <p className="mb-8 leading-relaxed text-white/85">
                      {card.text}
                    </p>
                    <a
                      href={site.whatsapp}
                      className={`inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-105 ${card.buttonText}`}
                    >
                      {card.buttonLabel}
                      <ArrowIcon className="size-3.5" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* contact info */}
      <section id="contact" className="bg-cream py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-14 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              التواصل
            </h5>
            <h3 className="text-3xl md:text-4xl">معلومات التواصل</h3>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            <Reveal className="h-full">
              <div className="h-full rounded-2xl bg-white p-9 text-center shadow-sm">
                <span className="mx-auto mb-5 flex size-18 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <ValueIcon name="mail" className="size-8" />
                </span>
                <h5 className="mb-1.5 text-lg">البريد الإلكتروني</h5>
                <p className="mb-3 text-sm text-body/80">
                  للتواصل العام والمراسلات
                </p>
                <a
                  href={`mailto:${site.email}`}
                  dir="ltr"
                  className="text-sm font-semibold text-primary transition-colors hover:text-gold"
                >
                  {site.email}
                </a>
              </div>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <div className="h-full rounded-2xl bg-white p-9 text-center shadow-sm">
                <span className="mx-auto mb-5 flex size-18 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <PhoneIcon className="size-8" />
                </span>
                <h5 className="mb-1.5 text-lg">واتساب</h5>
                <p className="mb-3 text-sm text-body/80">
                  للتواصل المباشر والاستفسارات
                </p>
                <a
                  href={site.whatsapp}
                  dir="ltr"
                  className="text-sm font-semibold text-primary transition-colors hover:text-gold"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </Reveal>
            <Reveal delay={200} className="h-full">
              <div className="h-full rounded-2xl bg-white p-9 text-center shadow-sm">
                <span className="mx-auto mb-5 flex size-18 items-center justify-center rounded-full bg-ink/10 text-ink-soft">
                  <ValueIcon name="share" className="size-8" />
                </span>
                <h5 className="mb-1.5 text-lg">منصات التواصل</h5>
                <p className="mb-4 text-sm text-body/80">
                  تابعنا على الشبكات الاجتماعية
                </p>
                <ul className="flex justify-center gap-2.5">
                  {site.socials.map((social) => (
                    <li key={social.icon}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="flex size-10 items-center justify-center rounded-full bg-cream text-primary transition-colors hover:bg-gold hover:text-white"
                      >
                        <SocialGlyph icon={social.icon} className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* contact form */}
      <section className="py-24">
        <div className="mx-auto w-full max-w-4xl px-4">
          <Reveal className="mb-12 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              راسلنا
            </h5>
            <h3 className="mb-4 text-3xl md:text-4xl">أرسل رسالتك</h3>
            <p className="mx-auto max-w-xl leading-relaxed">
              سواء كنت باحثاً، إعلامياً، متطوعاً، أو راغباً في الشراكة، نسعد
              بتواصلك معنا.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* cta */}
      <section className="bg-primary py-20">
        <Reveal className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-8 px-4">
          <div className="max-w-2xl">
            <h3 className="mb-3 text-3xl text-white md:text-4xl">
              {partnershipsCta.title}
            </h3>
            <p className="text-white/80">{partnershipsCta.text}</p>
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
