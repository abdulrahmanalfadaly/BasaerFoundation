import Image from '@/components/Image'
import { Link } from '@tanstack/react-router'
import { linkProps } from '@/lib/link'
import { programs } from '@/lib/home'
import { Reveal } from '@/components/Reveal'
import { Squiggle } from '@/components/Squiggle'

export function Programs() {
  return (
    <section className="pb-20">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h3 className="mb-4 text-3xl md:text-4xl">
            من أهم{' '}
            <span className="relative inline-block text-primary">
              البرامج
              <Squiggle />
            </span>
          </h3>
          <p>
            إذا كانت التحديات عاصفة… فالبرامج هي السفن التي نعبر بها إلى برّ
          </p>
        </Reveal>

        <Reveal delay={150}>
          {/* CSS scroll-snap carousel — replaces the template's Swiper */}
          <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4">
            {programs.map((program) => (
              <li
                key={program.title}
                className="w-80 shrink-0 snap-start overflow-hidden rounded-2xl bg-cream transition-shadow hover:shadow-lg"
              >
                <Link {...linkProps(program.href)} className="group block">
                  <span className="block overflow-hidden">
                    <Image
                      src={program.image}
                      alt=""
                      width={400}
                      height={260}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="block p-6">
                    <h3 className="mb-3 text-xl transition-colors group-hover:text-gold">
                      {program.title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed">
                      {program.description}
                    </p>
                    <span className="text-sm font-semibold text-primary underline-offset-4 group-hover:underline">
                      اقرأ المزيد
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
