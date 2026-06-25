"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { SectionHeading } from "./section-heading"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Freemium",
    price: "0€",
    period: "/ pour toujours",
    features: ["Accès aux modules essentiels", "Assistant IA (quota limité)", "5 Go de cloud personnel", "Communautés & formations gratuites"],
    cta: "Commencer gratuitement",
    highlight: false,
  },
  {
    name: "Premium",
    price: "19€",
    period: "/ mois",
    features: ["Tous les modules", "IA illimitée & multimodale", "1 To de cloud chiffré", "Déploiements cloud", "Support prioritaire", "Certifications incluses"],
    cta: "Passer Premium",
    highlight: true,
  },
  {
    name: "Entreprise",
    price: "Sur mesure",
    period: "",
    features: ["SSO, RBAC & ABAC", "SLA 99.99 % & SIEM dédié", "Multi-cloud privé", "API payantes & quotas", "DevSecOps managé", "Accompagnement dédié"],
    cta: "Contacter l'équipe",
    highlight: false,
  },
]

export function Pricing() {
  return (
    <section id="tarifs" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Monétisation"
          title={<>Un plan pour <span className="text-gradient">chaque ambition</span></>}
          subtitle="Du gratuit à l'entreprise mondiale. Marketplace, API payantes et services IA premium inclus."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={cn(
                "relative flex flex-col rounded-3xl border p-7",
                p.highlight
                  ? "glass-strong border-primary/40 glow"
                  : "border-border bg-card",
              )}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-secondary px-3 py-1 text-xs font-semibold text-background">
                  Le plus populaire
                </span>
              )}
              <h3 className="font-heading text-xl font-semibold">{p.name}</h3>
              <div className="mt-4 flex items-end gap-1">
                <span className="font-heading text-4xl font-bold">{p.price}</span>
                <span className="mb-1 text-sm text-muted-foreground">{p.period}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={cn(
                  "mt-7 w-full font-semibold",
                  p.highlight
                    ? "bg-gradient-to-r from-primary to-secondary text-background hover:opacity-90"
                    : "border border-border bg-transparent hover:bg-white/5",
                )}
              >
                <Link href="/dashboard">{p.cta}</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
