"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Bot, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const chat = [
  { role: "user", text: "Crée-moi une API REST sécurisée pour gérer des utilisateurs." },
  {
    role: "ai",
    text: "Voici un module NestJS avec auth JWT, Argon2id, validation Zod et rate-limiting. Je génère aussi les tests et le Dockerfile.",
  },
  { role: "user", text: "Parfait, déploie-le sur le cloud." },
  { role: "ai", text: "Pipeline CI/CD créé ✓ — build, scan sécurité, déploiement multi-cloud lancé." },
]

const capabilities = [
  "Génération de texte", "Génération de code", "Génération d'images",
  "Génération vidéo & audio", "Traduction", "Résumé automatique",
  "Analyse documentaire", "Recherche intelligente",
]

export function AiSpotlight() {
  return (
    <section id="ia" className="relative py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="glass mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-secondary">
            <Sparkles className="h-3.5 w-3.5" /> Assistant IA
          </span>
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Une intelligence qui <span className="text-gradient">vous suit partout</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            L'assistant UNIPORT comprend votre contexte sur tous les modules : il code, déploie, analyse,
            traduit et automatise pour vous. Multimodal, contextuel, toujours disponible.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2">
            {capabilities.map((c) => (
              <span key={c} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                {c}
              </span>
            ))}
          </div>

          <Button
            asChild
            className="group mt-8 bg-gradient-to-r from-primary to-secondary font-semibold text-background hover:opacity-90"
          >
            <Link href="/dashboard/intelligence-artificielle">
              Lancer l'assistant
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-5"
        >
          <div className="mb-4 flex items-center gap-2 border-b border-border pb-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-background">
              <Bot className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">UNIPORT AI</p>
              <p className="text-xs text-secondary">● en ligne</p>
            </div>
          </div>
          <div className="space-y-3">
            {chat.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i }}
                className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <p
                  className={
                    m.role === "user"
                      ? "max-w-[80%] rounded-2xl rounded-br-sm bg-primary/15 px-4 py-2.5 text-sm text-foreground"
                      : "max-w-[80%] rounded-2xl rounded-bl-sm border border-border bg-white/5 px-4 py-2.5 text-sm text-muted-foreground"
                  }
                >
                  {m.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
