"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { MapPin, Calendar, Award, Rocket } from "lucide-react"
import Image from "next/image"

const stats = [
  { label: "Années d'expérience", value: "3+", icon: Calendar },
  { label: "Projets réalisés", value: "20+", icon: Rocket },
  { label: "Certifications", value: "5+", icon: Award },
]

export function Profile() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="profil" className="py-24 relative">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-4"
            >
              À propos de moi
            </motion.span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Mon <span className="text-gradient">Profil</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Avatar / Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative mx-auto lg:mx-0"
            >
              <div className="relative w-72 h-72 md:w-80 md:h-80">
                {/* Animated border */}
                <motion.div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary via-accent to-primary"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Avatar container */}
                <div className="absolute inset-2 rounded-3xl bg-background overflow-hidden">
                  <Image
                    src="/images/avatar-placeholder.jpg"
                    alt="Photo de profil"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Floating badge */}
                <motion.div
                  className="absolute -bottom-4 -right-4 glass px-4 py-2 rounded-xl"
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-foreground font-medium">Disponible</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Bio Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Votre Nom
                </h3>
                <p className="text-primary font-medium flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Bamako, Mali
                </p>
              </div>

              <p className="text-muted-foreground leading-relaxed text-lg">
                Passionné par les technologies de l&apos;information, je suis spécialisé dans 
                la <strong className="text-foreground">maintenance des réseaux et télécommunications</strong>, 
                la <strong className="text-foreground">cybersécurité</strong> et le 
                <strong className="text-foreground"> développement web moderne</strong>.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Mon objectif est de créer des infrastructures robustes et sécurisées, 
                tout en développant des applications web innovantes qui répondent aux 
                besoins actuels des entreprises. Je combine expertise technique et 
                créativité pour délivrer des solutions sur mesure.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                {stats.map(({ label, value, icon: Icon }, index) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="text-center p-4 glass rounded-xl"
                  >
                    <Icon className="h-6 w-6 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">{value}</div>
                    <div className="text-xs text-muted-foreground">{label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
