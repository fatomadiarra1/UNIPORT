"use client"

import { Menu, Search, Bell, MessageSquare, Sparkles } from "lucide-react"

export function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-background/70 px-4 py-3 backdrop-blur-xl md:px-6">
      <button
        className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-white/5 lg:hidden"
        onClick={onMenu}
        aria-label="Ouvrir le menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="glass flex flex-1 items-center gap-2.5 rounded-xl px-3.5 py-2 lg:max-w-md">
        <Search className="h-4 w-4 text-primary" />
        <input
          placeholder="Rechercher dans UNIPORT…"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          aria-label="Recherche"
        />
        <kbd className="hidden rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground sm:inline">
          ⌘K
        </kbd>
      </div>

      <button className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-3.5 py-2 text-sm font-semibold text-background hover:opacity-90 sm:flex">
        <Sparkles className="h-4 w-4" /> Assistant IA
      </button>

      <div className="flex items-center gap-1">
        {[MessageSquare, Bell].map((Icon, i) => (
          <button
            key={i}
            className="relative grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-white/5 hover:text-foreground"
            aria-label="Notifications"
          >
            <Icon className="h-[18px] w-[18px]" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-secondary" />
          </button>
        ))}
        <span className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold text-background">
          FD
        </span>
      </div>
    </header>
  )
}
