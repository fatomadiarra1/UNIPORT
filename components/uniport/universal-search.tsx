"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Sparkles, CornerDownLeft } from "lucide-react"
import { modules } from "@/lib/modules"
import { cn } from "@/lib/utils"

const rotating = [
  "Génère une app mobile de gestion de tâches…",
  "Crée un pipeline CI/CD pour mon API Node.js…",
  "Trouve une formation en cybersécurité…",
  "Analyse ce document PDF et résume-le…",
  "Cherche un emploi de Data Scientist à distance…",
]

export function UniversalSearch() {
  const [value, setValue] = useState("")
  const [focused, setFocused] = useState(false)
  const [placeholderIdx, setPlaceholderIdx] = useState(0)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (value) return
    const id = setInterval(() => setPlaceholderIdx((i) => (i + 1) % rotating.length), 3000)
    return () => clearInterval(id)
  }, [value])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setFocused(false)
    }
    document.addEventListener("mousedown", onClick)
    return () => document.removeEventListener("mousedown", onClick)
  }, [])

  const results = value
    ? modules.filter(
        (m) =>
          m.label.toLowerCase().includes(value.toLowerCase()) ||
          m.tagline.toLowerCase().includes(value.toLowerCase()) ||
          m.description.toLowerCase().includes(value.toLowerCase()),
      )
    : modules.slice(1, 7)

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-2xl">
      <div
        className={cn(
          "glass-strong flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-all duration-300",
          focused ? "glow ring-1 ring-primary/40" : "ring-1 ring-white/5",
        )}
      >
        <Search className="h-5 w-5 shrink-0 text-primary" />
        <div className="relative flex-1">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            className="w-full bg-transparent text-[15px] text-foreground outline-none placeholder:text-transparent"
            aria-label="Recherche universelle UNIPORT"
          />
          {!value && (
            <AnimatePresence mode="wait">
              <motion.span
                key={placeholderIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-none absolute inset-y-0 left-0 flex items-center text-[15px] text-muted-foreground"
              >
                {rotating[placeholderIdx]}
              </motion.span>
            </AnimatePresence>
          )}
        </div>
        <span className="hidden items-center gap-1 rounded-md border border-border px-2 py-1 text-xs text-muted-foreground sm:flex">
          <Sparkles className="h-3 w-3 text-secondary" /> IA
        </span>
      </div>

      <AnimatePresence>
        {focused && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass-strong absolute z-30 mt-2 w-full overflow-hidden rounded-2xl p-2 text-left shadow-2xl"
          >
            <div className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-secondary">
              <Sparkles className="h-3.5 w-3.5" />
              Assistant IA — accès rapide aux modules
            </div>
            <div className="max-h-72 overflow-y-auto">
              {results.map((m) => (
                <Link
                  key={m.slug}
                  href={`/dashboard/${m.slug}`}
                  className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-primary">
                    <m.icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-medium text-foreground">{m.label}</span>
                    <span className="block text-xs text-muted-foreground">{m.tagline}</span>
                  </span>
                  <CornerDownLeft className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              ))}
              {results.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                  Aucun résultat. L'assistant IA peut générer une réponse personnalisée.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
