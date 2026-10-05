import { createFileRoute, Link } from '@tanstack/react-router'
import Image from '@/components/Image'
import { site } from '@/lib/site'
import {
  mediaCategories,
  mediaCta,
  mediaIntro,
  podcastItems,
  upcomingEvents,
} from '@/lib/media'
import type { Tone } from '@/lib/programs'
import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { Squiggle } from '@/components/Squiggle'
import { ValueIcon } from '@/components/icons-values'
import {
  ArrowIcon,
  ClockIcon,
  PinIcon,
  SocialGlyph,
  UserIcon,
} from '@/components/icons'

export const Route = createFileRoute('/media')({
  component: MediaPage,
  head: () => ({
    meta: [
      { title: 'الإعلام | هيئة بصائر العالمية' },
      {
        name: 'description',
        content:
          'منظومة الإعلام في هيئة بصائر العالمية: البرامج الوثائقية، الفيديوهات، بودكاست بصائر، الحملات العالمية، والفعاليات.',
      },
      { property: 'og:title', content: 'الإعلام | هيئة بصائر العالمية' },
      {
        property: 'og:description',
        content:
          'منظومة الإعلام في هيئة بصائر العالمية: البرامج الوثائقية، الفيديوهات، بودكاست بصائر، الحملات العالمية، والفعاليات.',
      },
    ],
  }),
})

const circleTone: Record<Tone, string> = {
  primary: 'bg-primary',
  gold: 'bg-gold',
  ink: 'bg-ink-soft',
}

const youtubeChannel = 'https://www.youtube.com/@BasaerFoundation'

function MediaPage() {
  return (
    <main>
      <PageHeader title="الإعلام" image="/img/page/header-media.jpg" />

      {/* intro */}
      <section className="bg-cream py-20">
        <Reveal className="mx-auto w-full max-w-4xl px-4 text-center">
          <h5 className="mb-4 font-heading text-base font-semibold text-gold">
            {mediaIntro.subtitle}
          </h5>
          <h2 className="mb-6 text-2xl leading-relaxed md:text-4xl md:leading-normal">
            {mediaIntro.statement}
          </h2>
          <p className="text-lg leading-loose">{mediaIntro.text}</p>
        </Reveal>
      </section>

      {/* six formats */}
      <section id="categories" className="py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mb-14 text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              القوالب الإعلامية
            </h5>
            <h3 className="text-3xl md:text-4xl">ستة قوالب لإيصال الرسالة</h3>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mediaCategories.map((category, i) => (
              <Reveal
                key={category.id}
                delay={Math.min(i % 3, 2) * 100}
                className="h-full"
              >
                <div
                  id={category.id}
                  className="h-full rounded-2xl border border-line bg-white p-9 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1"
                >
                  <span
                    className={`mx-auto mb-5 flex size-18 items-center justify-center rounded-full text-white ${circleTone[category.tone]}`}
                  >
                    <ValueIcon name={category.icon} className="size-8" />
                  </span>
                  <h4 className="mb-3 text-xl">{category.title}</h4>
                  <p className="text-sm leading-relaxed">{category.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* podcast */}
      <section className="bg-cream py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              استمع إلى
            </h5>
            <h3 className="text-3xl md:text-4xl">
              بودكاست{' '}
              <span className="relative inline-block text-primary">
                بصائر.
                <Squiggle className="text-ink" />
              </span>
            </h3>
          </Reveal>
          <div className="mb-12 grid gap-8 md:grid-cols-2">
            {podcastItems.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <a
                  href={youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-2xl bg-white text-center shadow-sm transition-shadow hover:shadow-lg"
                >
                  <span className="block overflow-hidden">
                    <Image
                      src={item.image}
                      alt=""
                      width={600}
                      height={340}
                      className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="block p-8">
                    <span className="mb-3 inline-block rounded-full bg-gold/15 px-4 py-1 text-xs font-semibold text-gold">
                      YouTube
                    </span>
                    <h4 className="mb-4 text-xl leading-snug transition-colors group-hover:text-gold">
                      {item.title}
                    </h4>
                    <span className="flex items-center justify-center gap-6 text-sm text-body">
                      <span className="flex items-center gap-2">
                        <UserIcon className="size-3.5" />
                        {item.author}
                      </span>
                      <span className="flex items-center gap-2">
                        <ClockIcon className="size-3.5" />
                        {item.date}
                      </span>
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center">
            <a
              href={youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-md bg-primary px-8 py-4 font-heading font-semibold text-white transition-colors hover:bg-gold"
            >
              شاهد القناة على يوتيوب
              <ArrowIcon className="size-3.5" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* upcoming events */}
      <section className="py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <h5 className="mb-2 font-heading text-base font-semibold text-gold">
              قادمة قريباً
            </h5>
            <h3 className="text-3xl md:text-4xl">
              الفعاليات{' '}
              <span className="relative inline-block text-primary">
                والمؤتمرات
                <Squiggle className="text-ink" />
              </span>
            </h3>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {upcomingEvents.map((event, i) => (
              <Reveal key={event.title} delay={i * 100}>
                <Link
                  to="/coming-soon"
                  className="group block overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-lg"
                >
                  <span className="block overflow-hidden">
                    <Image
                      src="/img/page/report-annual.jpg"
                      alt=""
                      width={400}
                      height={240}
                      className="aspect-[5/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="block p-7">
                    <span className="mb-3 inline-block rounded-md bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {event.date}
                    </span>
                    <h4 className="mb-3 text-lg leading-snug transition-colors group-hover:text-gold">
                      {event.title}
                    </h4>
                    <span className="mb-5 flex items-center gap-2 text-sm text-body">
                      <PinIcon className="size-4 text-gold" />
                      {event.location}
                    </span>
                    <span className="flex items-center gap-2 text-sm font-semibold text-primary">
                      المزيد
                      <ArrowIcon className="size-3" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* social band */}
      <section className="bg-primary py-24">
        <Reveal className="mx-auto w-full max-w-[1200px] px-4 text-center">
          <h5 className="mb-2 font-heading text-base font-semibold text-gold">
            تابعنا على
          </h5>
          <h3 className="mb-10 text-3xl text-white md:text-4xl">
            منصات التواصل الاجتماعي
          </h3>
          <ul className="mb-8 flex flex-wrap justify-center gap-4">
            {site.socials.map((social) => (
              <li key={social.icon}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex size-16 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-gold"
                >
                  <SocialGlyph icon={social.icon} className="size-6" />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-white/85">
            يصل محتوى بصائر إلى ملايين المشاهدات عبر منصاتنا المختلفة
          </p>
        </Reveal>
      </section>

      {/* cta */}
      <section className="bg-cream py-20">
        <Reveal className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-8 px-4">
          <div className="max-w-2xl">
            <h3 className="mb-3 text-3xl md:text-4xl">{mediaCta.title}</h3>
            <p>{mediaCta.text}</p>
          </div>
          <a
            href={site.whatsapp}
            className="rounded-md bg-primary px-8 py-4 font-heading font-semibold text-white transition-colors hover:bg-gold"
          >
            تواصل الآن
          </a>
        </Reveal>
      </section>
    </main>
  )
}
