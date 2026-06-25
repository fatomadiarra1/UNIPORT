"use client"

import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/sections/hero"
import { Profile } from "@/components/sections/profile"
import { Skills } from "@/components/sections/skills"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { CV } from "@/components/sections/cv"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/footer"
import { CustomCursor } from "@/components/custom-cursor"
import { LoadingScreen } from "@/components/loading-screen"
import { ParticlesBackground } from "@/components/particles-background"

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ParticlesBackground />
      <main className="min-h-screen relative z-10">
        <Navigation />
        <Hero />
        <Profile />
        <Skills />
        <Experience />
        <Projects />
        <CV />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
