"use client"

import { motion } from "framer-motion"
import { Bell, MessageSquare, Sparkles, Calendar, Activity } from "lucide-react"
import { accentHex } from "@/lib/modules"

const notifications = [
  { title: "Déploiement réussi", desc: "api-users · production", time: "2 min", color: accentHex.green },
  { title: "Scan sécurité terminé", desc: "0 vulnérabilité critique", time: "18 min", color: accentHex.cyan },
  { title: "Nouveau certificat", desc: "Cybersécurité — niveau 2", time: "1 h", color: accentHex.amber },
]

const messages = [
  { name: "Awa N.", text: "On valide le design du module IA ?", initials: "AN" },
  { name: "Karim B.", text: "Pipeline CI/CD prêt pour review.", initials: "KB" },
]

const suggestions = [
  "Optimiser le coût cloud (-23 %)",
  "Compléter la formation Kubernetes",
  "Activer la MFA WebAuthn",
]

const events = [
  { time: "14:00", title: "Revue d'architecture", color: accentHex.cyan },
  { time: "16:30", title: "Atelier Data Science", color: accentHex.violet },
]

function Card({ title, icon: Icon, children, delay = 0 }: { title: string; icon: typeof Bell; children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-2xl border border-border bg-card p-4"
    >
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
        <Icon className="h-4 w-4 text-primary" />
        {title}
      </div>
      {children}
    </motion.div>
  )
}

export function RightRail() {
  return (
    <aside className="hidden w-80 shrink-0 space-y-4 border-l border-border p-5 xl:block">
      <Card title="Notifications" icon={Bell}>
        <ul className="space-y-3">
          {notifications.map((n) => (
            <li key={n.title} className="flex gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: n.color }} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">{n.title}</p>
                <p className="truncate text-xs text-muted-foreground">{n.desc}</p>
              </div>
              <span className="text-xs text-muted-foreground">{n.time}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Messages" icon={MessageSquare} delay={0.05}>
        <ul className="space-y-3">
          {messages.map((m) => (
            <li key={m.name} className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 text-xs font-semibold text-primary">
                {m.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">{m.name}</p>
                <p className="truncate text-xs text-muted-foreground">{m.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Suggestions IA" icon={Sparkles} delay={0.1}>
        <ul className="space-y-2">
          {suggestions.map((s) => (
            <li
              key={s}
              className="flex items-center gap-2 rounded-lg border border-border bg-white/[0.02] px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-secondary/40 hover:text-foreground"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-secondary" />
              {s}
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Calendrier" icon={Calendar} delay={0.15}>
        <ul className="space-y-3">
          {events.map((e) => (
            <li key={e.title} className="flex items-center gap-3">
              <span className="w-12 text-xs font-medium text-muted-foreground">{e.time}</span>
              <span className="h-8 w-0.5 rounded-full" style={{ background: e.color }} />
              <span className="text-sm text-foreground">{e.title}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Activités récentes" icon={Activity} delay={0.2}>
        <ul className="space-y-2.5 text-sm text-muted-foreground">
          <li>Vous avez lancé un build cloud</li>
          <li>Awa a commenté votre projet</li>
          <li>Formation "Zero-Trust" complétée</li>
        </ul>
      </Card>
    </aside>
  )
}
