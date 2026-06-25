"use client"

import { motion } from "framer-motion"
import { Heart, ArrowUp, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const quickLinks = [
  { name: "Profil", href: "#profil" },
  { name: "Compétences", href: "#competences" },
  { name: "Expérience", href: "#experience" },
  { name: "Projets", href: "#projets" },
  { name: "CV", href: "#cv" },
  { name: "Contact", href: "#contact" },
]

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Mail, href: "mailto:votre.email@example.com", label: "Email" },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-12 border-t border-border">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.span
              className="text-2xl font-bold text-gradient inline-block mb-4"
              whileHover={{ scale: 1.05 }}
            >
              Portfolio
            </motion.span>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Expert en maintenance réseaux, cybersécurité et développement web. 
              Créons ensemble des solutions digitales innovantes et sécurisées.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Navigation</h4>
            <nav className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Réseaux sociaux</h4>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-xl text-muted-foreground hover:text-primary transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {currentYear} Votre Nom. Tous droits réservés. Fait avec{" "}
            <Heart className="inline h-4 w-4 text-red-500 fill-red-500" /> à Bamako
          </p>

          <Button
            variant="outline"
            size="sm"
            onClick={scrollToTop}
            className="glass border-primary/20 group"
          >
            <ArrowUp className="mr-2 h-4 w-4 group-hover:-translate-y-1 transition-transform" />
            Retour en haut
          </Button>
        </div>
      </div>
    </footer>
  )
}
