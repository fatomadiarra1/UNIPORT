"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { modules, accentHex } from "@/lib/modules"
import { SectionHeading } from "./section-heading"

const featured = modules.filter((m) => m.slug !== "dashboard" && m.slug !== "parametres")

export function Ecosystem() {
  return (
    <section id="ecosysteme" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="L'écosystème"
          title={<>Tout le numérique, <span className="text-gradient">réuni</span></>}
          subtitle="Plus de 20 modules interconnectés. Passez de l'IA au cloud, de la formation à la finance, sans jamais quitter UNIPORT."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((m, i) => (
            <motion.div
              key={m.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
            >
              <Link
                href={`/dashboard/${m.slug}`}
                className="glow-border card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-start justify-between">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl"
                    style={{ background: `${accentHex[m.accent]}1a`, color: accentHex[m.accent] }}
                  >
                    <m.icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold">{m.label}</h3>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">{m.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <span className="text-lg font-bold" style={{ color: accentHex[m.accent] }}>
                    {m.stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground">{m.stat.label}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
