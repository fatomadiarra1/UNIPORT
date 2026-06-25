"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Compass, Bot, ShieldCheck, Zap } from "lucide-react"
import { Logo } from "./logo"
import { UniversalSearch } from "./universal-search"
import { Button } from "@/components/ui/button"

const badges = [
  { icon: ShieldCheck, label: "Sécurité Zero-Trust" },
  { icon: Zap, label: "< 2s de chargement" },
  { icon: Bot, label: "IA intégrée partout" },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24">
      <div className="pointer-events-none absolute inset-0 grid-pattern" />
      <div className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-10 top-40 h-[320px] w-[320px] rounded-full bg-secondary/15 blur-[120px]" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <Logo className="scale-150" withText={false} />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
          La plateforme numérique universelle
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl"
        >
          Un seul portail.
          <br />
          <span className="text-gradient-animated">Un monde de possibilités.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-6 max-w-2xl text-balance text-lg text-muted-foreground"
        >
          IA, développement, cloud, cybersécurité, formation, finance, marketplace et bien plus —
          réunis dans <span className="text-foreground">une expérience unique</span>, ultra-rapide et sécurisée.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.26 }}
          className="mt-9 w-full"
        >
          <UniversalSearch />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34 }}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="group h-12 bg-gradient-to-r from-primary to-secondary px-7 text-base font-semibold text-background hover:opacity-90"
          >
            <Link href="/dashboard">
              Commencer
              <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 border-border px-7 text-base hover:bg-white/5">
            <a href="#ecosysteme">
              <Compass className="mr-1 h-5 w-5" />
              Explorer
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
        >
          {badges.map((b) => (
            <span key={b.label} className="inline-flex items-center gap-2">
              <b.icon className="h-4 w-4 text-secondary" />
              {b.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
