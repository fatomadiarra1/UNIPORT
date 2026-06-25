import Link from "next/link"
import { Github, Twitter, Linkedin } from "lucide-react"
import { Logo } from "./logo"

const groups = [
  {
    title: "Plateforme",
    links: [
      { label: "Écosystème", href: "#ecosysteme" },
      { label: "Intelligence Artificielle", href: "/dashboard/intelligence-artificielle" },
      { label: "Développement", href: "/dashboard/developpement-web" },
      { label: "Cloud", href: "/dashboard/cloud-computing" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Cybersécurité", href: "/dashboard/cybersecurite" },
      { label: "Formation", href: "/dashboard/formation" },
      { label: "Marketplace", href: "/dashboard/marketplace" },
      { label: "Emploi", href: "/dashboard/emploi" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { label: "Documentation", href: "/dashboard" },
      { label: "Tarifs", href: "#tarifs" },
      { label: "Actualités", href: "#actualites" },
      { label: "Communautés", href: "/dashboard/reseau-social" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border py-14">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Un seul portail. Un monde de possibilités. La plateforme numérique universelle.
            </p>
            <div className="mt-5 flex gap-3">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  aria-label="Réseau social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="mb-4 text-sm font-semibold">{g.title}</h4>
              <ul className="space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} UNIPORT. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Confidentialité</a>
            <a href="#" className="hover:text-foreground">Conditions</a>
            <a href="#" className="hover:text-foreground">Sécurité</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
