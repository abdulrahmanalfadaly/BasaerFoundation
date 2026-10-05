import Image from '@/components/Image'
import { useEffect, useState } from 'react'
import { site } from '@/lib/site'
import { ArrowIcon } from '@/components/icons'

type Slide = { subtitle: string; title: string; image: string }

const SLIDE_MS = 6000

/** Full-width fade slider — replaces the template's Swiper hero. */
export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(
      () => setActive((current) => (current + 1) % slides.length),
      SLIDE_MS,
    )
    return () => clearInterval(id)
  }, [slides.length])

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-ink md:min-h-[85vh]">
      {slides.map((slide, i) => (
        <div
          key={slide.title}
          aria-hidden={i !== active}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === active ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/45 to-black/20" />
          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-[1200px] px-4">
              <div
                className={`max-w-3xl transition-all delay-300 duration-700 ${
                  i === active
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-8 opacity-0'
                }`}
              >
                <span className="mb-4 block font-heading text-xl font-semibold text-gold md:text-2xl">
                  {slide.subtitle}
                </span>
                <h2 className="mb-8 text-4xl leading-tight text-white md:text-6xl">
                  {slide.title}
                </h2>
                <a
                  href={site.whatsapp}
                  className="inline-flex items-center gap-3 rounded-md bg-gold px-8 py-4 font-heading font-semibold text-white transition-colors hover:bg-primary"
                >
                  تواصل معنا
                  <ArrowIcon className="size-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-6 start-1/2 z-10 flex -translate-x-1/2 gap-2 rtl:translate-x-1/2">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`الشريحة ${i + 1}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active ? 'w-8 bg-gold' : 'w-2 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
