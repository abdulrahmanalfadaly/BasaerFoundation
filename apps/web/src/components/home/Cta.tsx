import Image from '@/components/Image'
import { Link } from '@tanstack/react-router'
import { linkProps } from '@/lib/link'
import { cta } from '@/lib/home'
import { Reveal } from '@/components/Reveal'
import { ArrowIcon } from '@/components/icons'

export function Cta() {
  return (
    <section className="bg-primary py-14">
      <Reveal className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-8 px-4">
        <div className="flex flex-wrap items-center gap-6">
          <Image src={cta.logo} alt="" width={90} height={90} />
          <div>
            <span className="mb-1 block text-sm text-gold">{cta.eyebrow}</span>
            <h3 className="text-3xl text-white md:text-4xl">{cta.title}</h3>
          </div>
        </div>
        <Link
          {...linkProps(cta.buttonHref)}
          className="inline-flex items-center gap-3 rounded-md bg-gold px-8 py-4 font-heading font-semibold text-white transition-colors hover:bg-white hover:text-primary"
        >
          {cta.buttonLabel}
          <ArrowIcon className="size-3.5" />
        </Link>
      </Reveal>
    </section>
  )
}
