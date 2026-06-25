"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Network, Shield, Code, Server, Database, Terminal } from "lucide-react"

const skillCategories = [
  {
    title: "Réseaux & Télécommunication",
    icon: Network,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "Configuration Cisco", level: 90 },
      { name: "Administration Réseau", level: 85 },
      { name: "TCP/IP & Protocoles", level: 88 },
      { name: "Câblage & Infrastructure", level: 92 },
    ],
  },
  {
    title: "Cybersécurité",
    icon: Shield,
    color: "from-red-500 to-orange-500",
    skills: [
      { name: "Pentest & Audit", level: 80 },
      { name: "Kali Linux", level: 85 },
      { name: "Sécurité Réseau", level: 88 },
      { name: "Analyse de Vulnérabilités", level: 82 },
    ],
  },
  {
    title: "Développement Web",
    icon: Code,
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "HTML / CSS / JS", level: 95 },
      { name: "React / Next.js", level: 88 },
      { name: "Tailwind CSS", level: 90 },
      { name: "TypeScript", level: 80 },
    ],
  },
  {
    title: "Systèmes & Serveurs",
    icon: Server,
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Linux Administration", level: 85 },
      { name: "Windows Server", level: 80 },
      { name: "Virtualisation", level: 78 },
      { name: "Cloud (AWS/Azure)", level: 70 },
    ],
  },
]

const technologies = [
  "Cisco", "Kali Linux", "React", "Next.js", "Node.js", "Python",
  "Wireshark", "Nmap", "Metasploit", "Docker", "Git", "MySQL",
  "MongoDB", "Tailwind CSS", "TypeScript", "Linux"
]

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-foreground font-medium">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  )
}

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="competences" className="py-24 relative bg-secondary/30">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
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
              Mes expertises
            </motion.span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Mes <span className="text-gradient">Compétences</span>
            </h2>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
                  className="glass rounded-2xl p-6 hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                  </div>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={categoryIndex * 0.15 + skillIndex * 0.1}
                      />
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Technologies Cloud */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center"
          >
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center justify-center gap-2">
              <Database className="h-5 w-5 text-primary" />
              Technologies & Outils
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {technologies.map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.8 + index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-4 py-2 glass rounded-full text-sm font-medium text-foreground hover:text-primary cursor-default transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
