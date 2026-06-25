"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts"
import {
  ArrowUpRight,
  TrendingUp,
  Cpu,
  ShieldCheck,
  GraduationCap,
  Sparkles,
} from "lucide-react"
import { modules, accentHex } from "@/lib/modules"

const stats = [
  { label: "Activité IA", value: "1 284", delta: "+18%", icon: Cpu, color: accentHex.cyan },
  { label: "Score sécurité", value: "98/100", delta: "+3", icon: ShieldCheck, color: accentHex.green },
  { label: "Projets actifs", value: "12", delta: "+2", icon: TrendingUp, color: accentHex.violet },
  { label: "Formations", value: "67%", delta: "+9%", icon: GraduationCap, color: accentHex.amber },
]

const chartData = [
  { d: "Lun", v: 32 },
  { d: "Mar", v: 48 },
  { d: "Mer", v: 41 },
  { d: "Jeu", v: 64 },
  { d: "Ven", v: 58 },
  { d: "Sam", v: 78 },
  { d: "Dim", v: 92 },
]

const quickAccess = modules.filter((m) =>
  ["intelligence-artificielle", "developpement-web", "cloud-computing", "cybersecurite", "formation", "marketplace"].includes(m.slug),
)

const recommendations = [
  { title: "Déployer votre API sur le multi-cloud", module: "Cloud Computing", slug: "cloud-computing" },
  { title: "Terminer le parcours Kubernetes", module: "Formation", slug: "formation" },
  { title: "Activer la détection d'anomalies IA", module: "Cybersécurité", slug: "cybersecurite" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">Bon retour 👋</p>
        <h1 className="font-heading text-2xl font-bold sm:text-3xl">Tableau de bord</h1>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="card-hover rounded-2xl border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between">
              <span
                className="grid h-10 w-10 place-items-center rounded-xl"
                style={{ background: `${s.color}1a`, color: s.color }}
              >
                <s.icon className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-secondary/10 px-2 py-0.5 text-xs font-medium text-secondary">
                {s.delta}
              </span>
            </div>
            <p className="mt-3 font-heading text-2xl font-bold">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Activity chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-2xl border border-border bg-card p-5 lg:col-span-2"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold">Activité de la semaine</h2>
            <span className="text-sm text-secondary">+27% vs. semaine dernière</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00E5FF" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#00E5FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="#94a3b8" tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#0f172a",
                    border: "1px solid rgba(148,163,184,0.2)",
                    borderRadius: 12,
                    color: "#fff",
                  }}
                  cursor={{ stroke: "#00E5FF", strokeOpacity: 0.3 }}
                />
                <Area type="monotone" dataKey="v" stroke="#00E5FF" strokeWidth={2.5} fill="url(#g)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* AI recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="rounded-2xl border border-border bg-card p-5"
        >
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-secondary" />
            <h2 className="font-heading text-lg font-semibold">Recommandations IA</h2>
          </div>
          <ul className="space-y-3">
            {recommendations.map((r) => (
              <li key={r.title}>
                <Link
                  href={`/dashboard/${r.slug}`}
                  className="group block rounded-xl border border-border bg-white/[0.02] p-3 transition-colors hover:border-secondary/40"
                >
                  <p className="text-sm font-medium leading-snug group-hover:text-foreground">{r.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{r.module}</p>
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Quick access */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <h2 className="mb-3 font-heading text-lg font-semibold">Accès rapide</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {quickAccess.map((m) => (
            <Link
              key={m.slug}
              href={`/dashboard/${m.slug}`}
              className="glow-border card-hover group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-border bg-card p-4"
            >
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                style={{ background: `${accentHex[m.accent]}1a`, color: accentHex[m.accent] }}
              >
                <m.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{m.label}</p>
                <p className="truncate text-xs text-muted-foreground">{m.tagline}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
