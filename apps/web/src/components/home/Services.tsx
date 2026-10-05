import Image from '@/components/Image'
import { Link } from '@tanstack/react-router'
import { linkProps } from '@/lib/link'
import { services } from '@/lib/home'
import { Reveal } from '@/components/Reveal'
import { ArrowIcon } from '@/components/icons'

export function Services() {
  return (
    <section className="bg-primary py-16">
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 150}>
            <Link
              {...linkProps(service.href)}
              className="group block h-full text-center"
            >
              <div className="flex h-full flex-col rounded-xl bg-white/[0.06] p-8 ring-1 ring-white/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-white/10 group-hover:ring-gold/60">
                <span className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-gold/15">
                  <Image src={service.icon} alt="" width={36} height={36} />
                </span>
                <h4 className="mb-3 text-lg leading-snug text-white">
                  {service.title}
                </h4>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-white/70">
                  {service.description}
                </p>
                <span className="mx-auto flex size-9 items-center justify-center rounded-full bg-white text-ink transition-colors group-hover:bg-gold group-hover:text-white">
                  <ArrowIcon className="size-3" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
