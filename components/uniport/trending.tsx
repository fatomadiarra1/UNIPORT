"use client"

import { TrendingUp } from "lucide-react"

const items = [
  "GPT multimodal", "Kubernetes 1.31", "Zero-Trust", "Rust 2024", "WebAuthn",
  "Edge AI", "RAG", "Next.js 16", "Post-quantum", "FinOps", "LLMOps",
  "Serverless GPU", "eBPF", "WebGPU", "Vector DB",
]

export function Trending() {
  return (
    <div className="relative overflow-hidden border-y border-border py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="flex w-max animate-marquee gap-8">
        {[...items, ...items].map((it, i) => (
          <span key={i} className="inline-flex items-center gap-2 whitespace-nowrap text-sm text-muted-foreground">
            <TrendingUp className="h-4 w-4 text-secondary" />
            {it}
          </span>
        ))}
      </div>
    </div>
  )
}
