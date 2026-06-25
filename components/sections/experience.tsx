"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Briefcase, Calendar, MapPin } from "lucide-react"

const timeline = [
  {
    type: "education",
    title: "Génie Informatique",
    organization: "Expert Lab Technologie",
    location: "Bamako, Mali",
    period: "2022 - 2024",
    description: "Formation approfondie en génie informatique couvrant le développement logiciel, les systèmes d'information et l'architecture des réseaux.",
    skills: ["Programmation", "Base de données", "Architecture logicielle"],
  },
  {
    type: "education",
    title: "Maintenance Réseaux & Télécommunication",
    organization: "CEFIB - Centre de Formation en Informatique de Bamako",
    location: "Bamako, Mali",
    period: "2020 - 2022",
    description: "Formation spécialisée en maintenance des équipements réseaux, configuration des systèmes de télécommunication et gestion des infrastructures IT.",
    skills: ["Cisco", "Infrastructure réseau", "Maintenance IT"],
  },
  {
    type: "experience",
    title: "Technicien Réseaux",
    organization: "Entreprise XYZ",
    location: "Bamako, Mali",
    period: "2023 - Présent",
    description: "Installation et maintenance des équipements réseaux. Configuration des routeurs et switches Cisco. Diagnostic et résolution des problèmes réseau.",
    skills: ["Administration réseau", "Support technique", "Documentation"],
  },
  {
    type: "experience",
    title: "Développeur Web Freelance",
    organization: "Auto-entrepreneur",
    location: "Remote",
    period: "2022 - Présent",
    description: "Conception et développement de sites web et applications pour divers clients. Utilisation des technologies modernes comme React et Next.js.",
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-4"
            >
              Mon parcours
            </motion.span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Expérience & <span className="text-gradient">Formation</span>
            </h2>
          </div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary" />

            {timeline.map((item, index) => {
              const isLeft = index % 2 === 0
              const Icon = item.type === "education" ? GraduationCap : Briefcase

              return (
                <motion.div
                  key={`${item.title}-${index}`}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex items-center mb-12 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <motion.div
                    className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-primary z-10"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.2 + 0.3 }}
                  >
                    <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30" />
                  </motion.div>

                  {/* Content card */}
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-8" : "md:pl-8"}`}>
                    <div className="glass rounded-2xl p-6 hover:scale-[1.02] transition-transform duration-300">
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`p-3 rounded-xl ${
                          item.type === "education" 
                            ? "bg-gradient-to-br from-blue-500 to-cyan-500" 
                            : "bg-gradient-to-br from-purple-500 to-pink-500"
                        }`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                          <p className="text-primary font-medium">{item.organization}</p>
                        </div>
                      </div>

                      {/* Meta info */}
                      <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {item.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {item.location}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
