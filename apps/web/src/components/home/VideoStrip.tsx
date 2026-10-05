import Image from '@/components/Image'
import { videoStrip } from '@/lib/home'
import { PlayIcon } from '@/components/icons'

export function VideoStrip() {
  return (
    <section aria-label="مقاطع من قنواتنا" className="bg-cream pb-16">
      <ul className="no-scrollbar flex snap-x gap-4 overflow-x-auto px-4">
        {videoStrip.map((video) => (
          <li key={video.href} className="w-56 shrink-0 snap-start">
            <a
              href={video.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-xl"
            >
              <Image
                src={video.image}
                alt=""
                width={320}
                height={320}
                className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
                <span className="flex size-12 scale-75 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <PlayIcon className="size-4 translate-x-0.5 rtl:-translate-x-0.5" />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
