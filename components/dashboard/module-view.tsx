"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Sparkles, Check, Play, Terminal } from "lucide-react"
import { moduleBySlug, accentHex } from "@/lib/modules"
import { Button } from "@/components/ui/button"

function AiChatDemo({ accent }: { accent: string }) {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Bonjour Fatoma 👋 Je suis l'assistant UNIPORT. Que voulez-vous créer aujourd'hui ?" },
  ])
  const [input, setInput] = useState("")

  const send = () => {
    if (!input.trim()) return
    const userText = input.trim()
    setMessages((m) => [...m, { role: "user", text: userText }])
    setInput("")
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          text: `Très bien ! Je prépare une réponse pour : « ${userText} ». (Démo UI — le backend IA sera branché ensuite.)`,
        },
      ])
    }, 500)
  }

  return (
    <div className="flex h-[420px] flex-col rounded-2xl border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: `${accent}1a`, color: accent }}>
          <Sparkles className="h-4 w-4" />
        </span>
        <span className="text-sm font-semibold">UNIPORT AI</span>
        <span className="ml-auto text-xs text-secondary">● en ligne</span>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <p
              className={
                m.role === "user"
                  ? "max-w-[80%] rounded-2xl rounded-br-sm bg-primary/15 px-4 py-2.5 text-sm"
                  : "max-w-[80%] rounded-2xl rounded-bl-sm border border-border bg-white/5 px-4 py-2.5 text-sm text-muted-foreground"
              }
            >
              {m.text}
            </p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 border-t border-border p-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Écrivez votre message…"
          className="flex-1 rounded-xl bg-white/5 px-3.5 py-2.5 text-sm outline-none placeholder:text-muted-foreground"
        />
        <Button onClick={send} size="icon" className="h-10 w-10 bg-gradient-to-r from-primary to-secondary text-background">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

function CodeEditorDemo() {
  const lines = [
    "import { NestFactory } from '@nestjs/core'",
    "import { AppModule } from './app.module'",
    "",
    "async function bootstrap() {",
    "  const app = await NestFactory.create(AppModule)",
    "  app.enableCors()",
    "  await app.listen(3000)",
    "}",
    "bootstrap()",
  ]
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-[#0b1222]">
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        <span className="ml-2 text-xs text-muted-foreground">main.ts</span>
        <Button size="sm" className="ml-auto h-7 gap-1 bg-gradient-to-r from-primary to-secondary text-xs text-background">
          <Play className="h-3 w-3" /> Exécuter
        </Button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        {lines.map((l, i) => (
          <div key={i} className="flex">
            <span className="w-8 select-none text-muted-foreground/50">{i + 1}</span>
            <code className="text-primary/90">{l}</code>
          </div>
        ))}
      </pre>
      <div className="flex items-center gap-2 border-t border-border px-4 py-2 text-xs text-muted-foreground">
        <Terminal className="h-3.5 w-3.5" /> Serveur démarré sur le port 3000 ✓
      </div>
    </div>
  )
}

function SocDemo({ accent }: { accent: string }) {
  const metrics = [
    { label: "Menaces bloquées", value: "1 932" },
    { label: "Alertes actives", value: "3" },
    { label: "Conformité", value: "98%" },
    { label: "Vulnérabilités", value: "0 critique" },
  ]
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {metrics.map((m) => (
        <div key={m.label} className="rounded-2xl border border-border bg-card p-4 text-center">
          <p className="font-heading text-2xl font-bold" style={{ color: accent }}>
            {m.value}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{m.label}</p>
        </div>
      ))}
    </div>
  )
}

export function ModuleView({ slug }: { slug: string }) {
  const module = moduleBySlug(slug)
  if (!module) return null
  const accent = accentHex[module.accent]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8"
      >
        <div
          className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full blur-[90px]"
          style={{ background: `${accent}33` }}
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
          <span
            className="grid h-14 w-14 place-items-center rounded-2xl"
            style={{ background: `${accent}1a`, color: accent }}
          >
            <module.icon className="h-7 w-7" />
          </span>
          <div className="flex-1">
            <span className="text-sm" style={{ color: accent }}>
              {module.tagline}
            </span>
            <h1 className="font-heading text-2xl font-bold sm:text-3xl">{module.label}</h1>
          </div>
          <div className="rounded-2xl border border-border px-5 py-3 text-center">
            <p className="font-heading text-2xl font-bold" style={{ color: accent }}>
              {module.stat.value}
            </p>
            <p className="text-xs text-muted-foreground">{module.stat.label}</p>
          </div>
        </div>
        <p className="relative mt-5 max-w-2xl text-muted-foreground">{module.description}</p>
      </motion.div>

      {/* Module-specific interactive panel */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08 }}
      >
        {module.slug === "intelligence-artificielle" && <AiChatDemo accent={accent} />}
        {module.slug === "developpement-web" && <CodeEditorDemo />}
        {module.slug === "cybersecurite" && <SocDemo accent={accent} />}
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.12 }}
      >
        <h2 className="mb-3 font-heading text-lg font-semibold">Fonctionnalités</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {module.features.map((f) => (
            <div
              key={f}
              className="card-hover flex items-center gap-3 rounded-2xl border border-border bg-card p-4"
            >
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                style={{ background: `${accent}1a`, color: accent }}
              >
                <Check className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium">{f}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
