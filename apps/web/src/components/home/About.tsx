import Image from '@/components/Image'
import { Link } from '@tanstack/react-router'
import { about } from '@/lib/home'
import { Counter } from '@/components/Counter'
import { Reveal } from '@/components/Reveal'
import { Squiggle } from '@/components/Squiggle'
import { ArrowIcon } from '@/components/icons'

export function About() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-14 px-4 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="grid grid-cols-2 items-end gap-4">
              <Image
                src="/img/home/about-1.jpg"
                alt="من أنشطة هيئة بصائر"
                width={400}
                height={480}
                className="rounded-2xl object-cover"
              />
              <Image
                src="/img/home/about-2.jpg"
                alt="من أنشطة هيئة بصائر"
                width={400}
                height={360}
                className="mb-10 rounded-2xl object-cover"
              />
            </div>
            <div className="absolute bottom-4 start-6 flex items-center gap-3 rounded-xl bg-gold px-6 py-4 text-white shadow-lg">
              <span className="font-heading text-4xl font-bold">
                <Counter end={about.experienceYears} duration={1000} />
              </span>
              <span className="text-sm leading-tight">
                سنين
                <br />
                خبرة
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <h5 className="mb-3 font-heading text-base font-semibold text-gold">
            {about.subtitle}
          </h5>
          <h3 className="mb-6 text-3xl leading-snug md:text-4xl">
            {about.titleStart}{' '}
            <span className="relative inline-block text-primary">
              {about.titleHighlight}
              <Squiggle />
            </span>
          </h3>
          <p className="mb-9 leading-relaxed">{about.text}</p>
          <ul className="mb-9 space-y-6">
            {about.features.map((feature) => (
              <li key={feature.title} className="flex items-center gap-4">
                <span className="flex size-13 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Image src={feature.icon} alt="" width={25} height={25} />
                </span>
                <div>
                  <h5 className="mb-0.5 text-base">{feature.title}</h5>
                  <p className="text-sm">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link
            to="/about"
            hash="vision"
            className="inline-flex items-center gap-3 rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gold"
          >
            اقرأ المزيد عن رؤيتنا
            <ArrowIcon className="size-3.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
