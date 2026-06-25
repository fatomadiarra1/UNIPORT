import Link from "next/link"
import { ArrowRight, Mail, Lock, Github, Chrome, Fingerprint } from "lucide-react"
import { Logo } from "@/components/uniport/logo"
import { Button } from "@/components/ui/button"

export const metadata = { title: "Connexion — UNIPORT" }

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen place-items-center px-4 py-16">
      <div className="pointer-events-none absolute inset-0 grid-pattern" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />

      <div className="glass-strong relative w-full max-w-md rounded-3xl p-8">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo withText={false} className="scale-125" />
          <h1 className="mt-5 font-heading text-2xl font-bold">Bon retour sur UNIPORT</h1>
          <p className="mt-1 text-sm text-muted-foreground">Un seul portail. Un monde de possibilités.</p>
        </div>

        <div className="space-y-3">
          <div className="glass flex items-center gap-3 rounded-xl px-3.5 py-3">
            <Mail className="h-4 w-4 text-primary" />
            <input
              type="email"
              placeholder="Adresse e-mail"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          <div className="glass flex items-center gap-3 rounded-xl px-3.5 py-3">
            <Lock className="h-4 w-4 text-primary" />
            <input
              type="password"
              placeholder="Mot de passe"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>

          <Button
            asChild
            className="group h-11 w-full bg-gradient-to-r from-primary to-secondary font-semibold text-background hover:opacity-90"
          >
            <Link href="/dashboard">
              Se connecter
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>

          <Button asChild variant="outline" className="h-11 w-full border-border hover:bg-white/5">
            <Link href="/dashboard">
              <Fingerprint className="mr-2 h-4 w-4 text-secondary" /> Continuer avec WebAuthn
            </Link>
          </Button>
        </div>

        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" /> ou <span className="h-px flex-1 bg-border" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button asChild variant="outline" className="h-11 border-border hover:bg-white/5">
            <Link href="/dashboard">
              <Chrome className="mr-2 h-4 w-4" /> Google
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-11 border-border hover:bg-white/5">
            <Link href="/dashboard">
              <Github className="mr-2 h-4 w-4" /> GitHub
            </Link>
          </Button>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Pas encore de compte ?{" "}
          <Link href="/dashboard" className="text-primary hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </main>
  )
}
