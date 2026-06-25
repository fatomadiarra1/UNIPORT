import { Navbar } from "@/components/uniport/navbar"
import { Hero } from "@/components/uniport/hero"
import { Trending } from "@/components/uniport/trending"
import { Ecosystem } from "@/components/uniport/ecosystem"
import { AiSpotlight } from "@/components/uniport/ai-spotlight"
import { Stats } from "@/components/uniport/stats"
import { News } from "@/components/uniport/news"
import { Pricing } from "@/components/uniport/pricing"
import { Cta } from "@/components/uniport/cta"
import { SiteFooter } from "@/components/uniport/site-footer"
import { ParticlesBackground } from "@/components/particles-background"

export default function Home() {
  return (
    <>
      <ParticlesBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Trending />
        <Ecosystem />
        <AiSpotlight />
        <Stats />
        <News />
        <Pricing />
        <Cta />
        <SiteFooter />
      </main>
    </>
  )
}
