import Image from '@/components/Image'
import { BackButton } from '@/components/BackButton'

export function UnderConstruction({ title }: { title: string }) {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden py-40">
      {/*
        Was a static `import errorBg from "@/public/img/error-bg.jpg"` with
        `placeholder="blur"`. Vite resolves `@/*` to `src/*`, and there is no
        image pipeline here to generate blur data — so this references the
        public path directly and drops the placeholder.
      */}
      <Image
        src="/img/error-bg.jpg"
        alt=""
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/75" />
      <div className="relative z-10 px-4 text-center">
        <h1 className="mb-10 text-4xl leading-snug text-white md:text-6xl">
          {title}
        </h1>
        <BackButton />
      </div>
    </main>
  )
}
