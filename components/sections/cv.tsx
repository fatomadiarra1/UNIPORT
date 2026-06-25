"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Download, FileText, Eye, CheckCircle, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = [
  "Formation en Maintenance Réseaux & Télécommunication",
  "Expertise en Cybersécurité et Pentest",
  "Développement Web Full-Stack Moderne",
  "Certification Cisco (en cours)",
  "Maîtrise de Linux et Windows Server",
  "Disponible pour missions et CDI",
]

export function CV() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="cv" className="py-24 relative">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-4"
            >
              Mon curriculum
            </motion.span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Mon <span className="text-gradient">CV</span>
            </h2>
          </div>

          {/* CV Preview Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass rounded-3xl p-8 md:p-12"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* CV Visual Preview */}
              <div className="relative">
                <motion.div
                  className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 border border-primary/20"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4">
                    <Star className="h-5 w-5 text-primary" />
                  </div>
                  
                  {/* Mini CV representation */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary-foreground">VN</span>
                      </div>
                      <div>
                        <div className="h-4 w-32 bg-foreground/20 rounded mb-2" />
                        <div className="h-3 w-24 bg-primary/40 rounded" />
                      </div>
                    </div>
                    
                    <div className="border-t border-primary/20 pt-4 space-y-2">
                      <div className="h-3 w-full bg-foreground/10 rounded" />
                      <div className="h-3 w-5/6 bg-foreground/10 rounded" />
                      <div className="h-3 w-4/6 bg-foreground/10 rounded" />
                    </div>
                    
                    <div className="border-t border-primary/20 pt-4 space-y-2">
                      <div className="h-3 w-20 bg-primary/40 rounded mb-3" />
                      <div className="flex gap-2">
                        <div className="h-6 w-16 bg-secondary rounded-full" />
                        <div className="h-6 w-20 bg-secondary rounded-full" />
                        <div className="h-6 w-14 bg-secondary rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* Floating icon */}
                  <motion.div
                    className="absolute -bottom-4 -right-4 p-4 glass rounded-2xl"
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <FileText className="h-8 w-8 text-primary" />
                  </motion.div>
                </motion.div>
              </div>

              {/* CV Info & Download */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Téléchargez mon CV complet
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Découvrez mon parcours détaillé, mes compétences techniques et mes 
                    réalisations professionnelles dans mon CV au format PDF.
                  </p>
                </div>

                {/* Highlights */}
                <div className="space-y-3">
                  {highlights.slice(0, 4).map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-foreground">{item}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button size="lg" className="group flex-1">
                    <Download className="mr-2 h-5 w-5 group-hover:-translate-y-1 transition-transform" />
                    Télécharger PDF
                  </Button>
                  <Button size="lg" variant="outline" className="glass border-primary/20 flex-1">
                    <Eye className="mr-2 h-5 w-5" />
                    Aperçu
                  </Button>
                </div>
              </div>
            </div>

            {/* Additional highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-8 pt-8 border-t border-border"
            >
              <div className="flex flex-wrap gap-3 justify-center">
                {highlights.slice(4).map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 glass rounded-full text-sm font-medium text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
