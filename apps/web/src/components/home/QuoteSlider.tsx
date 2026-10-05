import Image from '@/components/Image'
import { useState } from 'react'
import { ArrowIcon } from '@/components/icons'

type Quote = { avatar: string; author: string; platform: string; text: string }

export function QuoteSlider({ quotes }: { quotes: Quote[] }) {
  const [active, setActive] = useState(0)
  const step = (delta: number) =>
    setActive((current) => (current + delta + quotes.length) % quotes.length)
  const quote = quotes[active]

  return (
    <div>
      <figure key={active} className="animate-quote mb-8">
        <Image
          src={quote.avatar}
          alt=""
          width={64}
          height={64}
          className="mb-5 rounded-full object-cover"
        />
        <blockquote className="mb-6 leading-loose text-white/90">
          {quote.text}
        </blockquote>
        <figcaption>
          <span className="block font-heading text-lg font-bold text-white">
            {quote.author}
          </span>
          <span className="text-sm text-gold">{quote.platform}</span>
        </figcaption>
      </figure>
      <div className="flex gap-3">
        <button
          type="button"
          aria-label="الاقتباس السابق"
          onClick={() => step(-1)}
          className="flex size-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-gold hover:bg-gold"
        >
          <ArrowIcon className="size-3.5 -scale-x-100 rtl:scale-x-100" />
        </button>
        <button
          type="button"
          aria-label="الاقتباس التالي"
          onClick={() => step(1)}
          className="flex size-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-gold hover:bg-gold"
        >
          <ArrowIcon className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
