import { Link } from '@tanstack/react-router'
import { eventsSection } from '@/lib/home'
import { Reveal } from '@/components/Reveal'
import { ArrowIcon, ClockIcon, PinIcon } from '@/components/icons'

export function Events() {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <Reveal className="mb-12 flex flex-wrap items-center justify-between gap-6">
          <h3 className="text-3xl md:text-4xl">الأحداث الأخيرة والقادمة</h3>
          <a
            href={eventsSection.moreHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gold"
          >
            المزيد من الأحداث
            <ArrowIcon className="size-3.5" />
          </a>
        </Reveal>

        <Reveal delay={100}>
          <ul className="divide-y divide-line-warm rounded-2xl bg-white px-8 shadow-sm">
            {eventsSection.events.map((event) => (
              <li
                key={event.title}
                className="flex flex-wrap items-center gap-6 py-8"
              >
                <div className="w-24 text-center">
                  <span className="block font-heading text-4xl font-bold text-gold">
                    {event.day}
                  </span>
                  <span className="text-sm">{event.month}</span>
                </div>
                <div className="min-w-60 flex-1">
                  <h3 className="mb-2 text-xl md:text-2xl">
                    <Link
                      to="/coming-soon"
                      className="transition-colors hover:text-gold"
                    >
                      {event.title}
                    </Link>
                  </h3>
                  <div className="flex flex-wrap gap-5 text-sm">
                    <span className="flex items-center gap-2">
                      <ClockIcon className="size-4 text-gold" />
                      <span dir="ltr">{event.time}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <PinIcon className="size-4 text-gold" />
                      {event.location}
                    </span>
                  </div>
                </div>
                <Link
                  to="/coming-soon"
                  aria-label={`تفاصيل: ${event.title}`}
                  className="flex size-12 items-center justify-center rounded-full border border-line-warm text-ink transition-colors hover:border-gold hover:bg-gold hover:text-white"
                >
                  <ArrowIcon className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
