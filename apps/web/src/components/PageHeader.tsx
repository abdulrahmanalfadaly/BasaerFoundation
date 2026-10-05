import { Link } from '@tanstack/react-router'
import Image from '@/components/Image'
import { HomeIcon } from '@/components/icons'

/** Breadcrumb hero shared by all inner pages. */
export function PageHeader({ title, image }: { title: string; image: string }) {
  return (
    <section className="relative flex min-h-80 items-end overflow-hidden bg-ink md:min-h-96">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
      <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-14 pt-24">
        <nav
          aria-label="مسار التنقل"
          className="mb-3 flex items-center gap-2 text-sm text-white/80"
        >
          <Link
            to="/"
            className="flex items-center gap-1.5 transition-colors hover:text-gold"
          >
            <HomeIcon className="size-4" />
            الرئيسية
          </Link>
          <span aria-hidden>/</span>
          <span className="text-gold">{title}</span>
        </nav>
        <h1 className="text-4xl text-white md:text-5xl">{title}</h1>
      </div>
    </section>
  )
}
