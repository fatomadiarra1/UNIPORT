"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, Github, Eye, Shield, Server, Code, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Système de Monitoring Réseau",
    description: "Application de surveillance en temps réel des équipements réseau avec alertes automatiques et tableaux de bord interactifs.",
    image: "/api/placeholder/600/400",
    category: "Réseaux",
    icon: Server,
    technologies: ["Python", "Grafana", "SNMP", "Docker"],
    github: "https://github.com",
    demo: "https://demo.com",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Outil d'Audit de Sécurité",
    description: "Suite d'outils automatisés pour l'analyse de vulnérabilités et la génération de rapports de sécurité détaillés.",
    image: "/api/placeholder/600/400",
    category: "Cybersécurité",
    icon: Shield,
    technologies: ["Python", "Kali Linux", "Nmap", "Bash"],
    github: "https://github.com",
    demo: null,
    color: "from-red-500 to-orange-500",
  },
  {
    title: "Portfolio Moderne",
    description: "Portfolio personnel avec design futuriste, animations fluides et mode sombre/clair. Construit avec Next.js et Framer Motion.",
    image: "/api/placeholder/600/400",
    category: "Web Dev",
    icon: Code,
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com",
    demo: "https://demo.com",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Site E-commerce",
    description: "Plateforme de commerce électronique complète avec panier, paiement sécurisé et gestion des commandes.",
    image: "/api/placeholder/600/400",
    category: "Web Dev",
    icon: Globe,
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    github: "https://github.com",
    demo: "https://demo.com",
    color: "from-green-500 to-emerald-500",
  },
]

const categories = ["Tous", "Réseaux", "Cybersécurité", "Web Dev"]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState("Tous")
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const filteredProjects = activeCategory === "Tous" 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="projets" className="py-24 relative bg-secondary/30">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-4"
            >
              Mes réalisations
            </motion.span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Mes <span className="text-gradient">Projets</span>
            </h2>
          </div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full transition-all ${
                  activeCategory === category ? "" : "glass border-primary/20"
                }`}
              >
                {category}
              </Button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {filteredProjects.map((project, index) => {
              const Icon = project.icon
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  onMouseEnter={() => setHoveredProject(index)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className="group relative"
                >
                  <div className="glass rounded-2xl overflow-hidden h-full">
                    {/* Project Image/Preview */}
                    <div className="relative h-48 bg-gradient-to-br from-secondary to-background overflow-hidden">
                      {/* Gradient overlay with icon */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20`} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          animate={hoveredProject === index ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Icon className="h-20 w-20 text-foreground/20" />
                        </motion.div>
                      </div>
                      
                      {/* Category badge */}
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${project.color}`}>
                          {project.category}
                        </span>
                      </div>

                      {/* Hover overlay */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredProject === index ? 1 : 0 }}
                        className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center gap-4"
                      >
                        {project.demo && (
                          <motion.a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 glass rounded-full text-primary hover:scale-110 transition-transform"
                            whileHover={{ y: -2 }}
                            aria-label="Voir la démo"
                          >
                            <Eye className="h-5 w-5" />
                          </motion.a>
                        )}
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 glass rounded-full text-primary hover:scale-110 transition-transform"
                          whileHover={{ y: -2 }}
                          aria-label="Voir sur GitHub"
                        >
                          <Github className="h-5 w-5" />
                        </motion.a>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* View More Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <Button variant="outline" className="glass border-primary/20 group">
              <span>Voir tous les projets</span>
              <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
