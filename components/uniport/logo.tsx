import { cn } from "@/lib/utils"

export function Logo({ className, withText = true }: { className?: string; withText?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-background shadow-[0_0_24px_rgba(0,229,255,0.45)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <path
            d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
          <circle cx="19.5" cy="4.5" r="2" fill="currentColor" />
        </svg>
      </span>
      {withText && (
        <span className="font-heading text-lg font-bold tracking-tight">
          UNI<span className="text-gradient">PORT</span>
        </span>
      )}
    </div>
  )
}
