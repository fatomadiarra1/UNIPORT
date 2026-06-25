"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "21", label: "Modules unifiés" },
  { value: "100M+", label: "Utilisateurs visés" },
  { value: "99.99%", label: "Disponibilité" },
  { value: "< 2s", label: "Temps de chargement" },
]

export function Stats() {
  return (
    <section className="relative py-12">
      <div className="mx-auto max-w-5xl px-4">
        <div className="glass-strong grid grid-cols-2 gap-px overflow-hidden rounded-3xl md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col items-center justify-center gap-1 p-8 text-center"
            >
              <span className="font-heading text-3xl font-bold text-gradient sm:text-4xl">{s.value}</span>
              <span className="text-sm text-muted-foreground">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
