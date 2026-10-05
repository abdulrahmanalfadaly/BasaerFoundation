import Image from '@/components/Image'
import { podcastSection } from '@/lib/home'
import { Reveal } from '@/components/Reveal'
import { Squiggle } from '@/components/Squiggle'
import { ArrowIcon, ClockIcon, UserIcon } from '@/components/icons'

export function Podcast() {
  return (
    <section className="bg-cream pb-10 pt-24">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h5 className="mb-2 font-heading text-base font-semibold text-gold">
            {podcastSection.subtitle}
          </h5>
          <h3 className="text-3xl md:text-4xl">
            {podcastSection.titleStart}{' '}
            <span className="relative inline-block text-primary">
              {podcastSection.titleHighlight}
              <Squiggle className="text-ink" />
            </span>
          </h3>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {podcastSection.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <a
                href={item.href}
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
                    Youtube
                  </span>
                  <h4 className="mb-4 text-xl leading-snug transition-colors group-hover:text-gold">
                    {item.title}
                  </h4>
                  <span className="mb-6 flex items-center justify-center gap-6 text-sm text-body">
                    <span className="flex items-center gap-2">
                      <UserIcon className="size-3.5" />
                      {item.author}
                    </span>
                    <span className="flex items-center gap-2">
                      <ClockIcon className="size-3.5" />
                      {item.date}
                    </span>
                  </span>
                  <span className="mx-auto flex size-11 items-center justify-center rounded-full border border-line-warm text-ink transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-white">
                    <ArrowIcon className="size-3.5" />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
