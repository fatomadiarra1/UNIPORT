"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Cta() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass-strong noise-overlay relative overflow-hidden rounded-[2rem] px-8 py-16 text-center"
        >
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
          <h2 className="relative font-heading text-3xl font-bold sm:text-5xl">
            Prêt à entrer dans <span className="text-gradient-animated">UNIPORT</span> ?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-muted-foreground">
            Un seul portail. Un monde de possibilités. Rejoignez la plateforme numérique universelle.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="group h-12 bg-gradient-to-r from-primary to-secondary px-8 text-base font-semibold text-background hover:opacity-90"
            >
              <Link href="/dashboard">
                Créer mon compte
                <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 border-border px-8 text-base hover:bg-white/5">
              <a href="#ecosysteme">Découvrir l'écosystème</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
