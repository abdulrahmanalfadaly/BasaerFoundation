import Image from '@/components/Image'
import { videoShowcase } from '@/lib/home'
import { Reveal } from '@/components/Reveal'
import { PlayIcon } from '@/components/icons'
import { QuoteSlider } from '@/components/home/QuoteSlider'

export function VideoShowcase() {
  return (
    <section className="relative overflow-hidden py-24">
      <Image
        src={videoShowcase.background}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-primary/90" />

      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-14 px-4 lg:grid-cols-2">
        <Reveal className="flex items-center justify-center py-10">
          <div className="text-center">
            <a
              href={videoShowcase.videoHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={videoShowcase.videoLabel}
              className="group mx-auto mb-5 flex size-24 items-center justify-center rounded-full bg-white text-primary shadow-[0_0_0_12px_rgba(255,255,255,0.15)] transition-all hover:bg-gold hover:text-white hover:shadow-[0_0_0_16px_rgba(193,156,64,0.25)]"
            >
              <PlayIcon className="size-7 translate-x-0.5 rtl:-translate-x-0.5" />
            </a>
            <p className="font-heading font-semibold text-white">
              {videoShowcase.videoLabel}
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <h5 className="mb-3 font-heading text-base font-semibold text-gold">
            {videoShowcase.subtitle}
          </h5>
          <h3 className="mb-8 text-3xl text-white md:text-4xl">
            {videoShowcase.title}
          </h3>
          <QuoteSlider quotes={videoShowcase.quotes} />
        </Reveal>
      </div>
    </section>
  )
}
