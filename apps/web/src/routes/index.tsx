import { createFileRoute } from '@tanstack/react-router'
import { heroSlides } from '@/lib/home'
import { HeroSlider } from '@/components/home/HeroSlider'
import { Services } from '@/components/home/Services'
import { About } from '@/components/home/About'
import { Stats } from '@/components/home/Stats'
import { Programs } from '@/components/home/Programs'
import { Events } from '@/components/home/Events'
import { VideoShowcase } from '@/components/home/VideoShowcase'
import { Podcast } from '@/components/home/Podcast'
import { VideoStrip } from '@/components/home/VideoStrip'
import { Cta } from '@/components/home/Cta'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main>
      <HeroSlider slides={heroSlides} />
      <Services />
      <About />
      <Stats />
      <Programs />
      <Events />
      <VideoShowcase />
      <Podcast />
      <VideoStrip />
      <Cta />
    </main>
  )
}
