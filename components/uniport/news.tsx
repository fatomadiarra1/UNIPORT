"use client"

import { motion } from "framer-motion"
import { Clock } from "lucide-react"
import { SectionHeading } from "./section-heading"

const news = [
  {
    tag: "Intelligence Artificielle",
    title: "Les modèles multimodaux atteignent un nouveau palier de raisonnement",
    time: "il y a 2 h",
    color: "#00E5FF",
  },
  {
    tag: "Cybersécurité",
    title: "Migration post-quantique : ce que les entreprises doivent anticiper",
    time: "il y a 4 h",
    color: "#00FF99",
  },
  {
    tag: "Cloud",
    title: "FinOps : réduire jusqu'à 40 % la facture multi-cloud",
    time: "il y a 6 h",
    color: "#7C5CFF",
  },
  {
    tag: "Développement",
    title: "Next.js 16 et l'ère du rendu hybride à grande échelle",
    time: "il y a 8 h",
    color: "#FFB020",
  },
  {
    tag: "Data Science",
    title: "Les bases vectorielles deviennent le cœur des apps IA",
    time: "il y a 10 h",
    color: "#00E5FF",
  },
  {
    tag: "FinTech",
    title: "L'épargne automatisée pilotée par IA séduit les jeunes actifs",
    time: "il y a 12 h",
    color: "#00FF99",
  },
]

export function News() {
  return (
    <section id="actualites" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Actualités du monde"
          title={<>Le <span className="text-gradient">pouls du numérique</span>, en direct</>}
          subtitle="Tendances technologiques, IA, cybersécurité et finance — résumées par notre IA, à jour en continu."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((n, i) => (
            <motion.article
              key={n.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              className="card-hover group flex h-full flex-col rounded-2xl border border-border bg-card p-5"
            >
              <span
                className="inline-block w-fit rounded-full px-2.5 py-1 text-xs font-medium"
                style={{ background: `${n.color}1a`, color: n.color }}
              >
                {n.tag}
              </span>
              <h3 className="mt-3 flex-1 font-medium leading-snug transition-colors group-hover:text-primary">
                {n.title}
              </h3>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" /> {n.time}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
