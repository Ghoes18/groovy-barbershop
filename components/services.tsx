"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { Scissors, Sparkles, Waves, Star } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "Corte Clássico",
    price: "30€",
    description: "Um estilo atemporal que nunca sai de moda",
  },
  {
    icon: Sparkles,
    title: "Mestre do Fade",
    price: "40€",
    description: "Fades suaves que se misturam como manteiga",
  },
  {
    icon: Waves,
    title: "Escultura de Barba",
    price: "25€",
    description: "Molda e estiliza a tua obra-prima facial",
  },
  {
    icon: Star,
    title: "Tratamento Completo",
    price: "60€",
    description: "O pacote completo - corte, barba e estilo",
  },
]

export function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" })

  return (
    <section ref={sectionRef} id="services" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.h2
            className="bubble-text text-3xl md:text-4xl lg:text-5xl text-secondary mb-3"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            OS NOSSOS <motion.span
              className="text-primary"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
            >
              SERVIÇOS
            </motion.span>
          </motion.h2>
          <motion.p
            className="text-lg text-foreground/80 max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Escolhe o teu estilo e deixa os nossos barbeiros especialistas fazerem a sua magia!
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ 
                duration: 0.6, 
                delay: 1.0 + (index * 0.1),
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.2 }
              }}
            >
              <Card className="border-2 border-black cartoon-shadow hover-lift transition-transform bg-white h-full relative z-10">
                <CardContent className="p-6 text-center h-full flex flex-col justify-between">
                  <div>
                    <motion.div
                      className="bg-primary p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center"
                      whileHover={{ 
                        scale: 1.05,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <service.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="bubble-text text-lg text-secondary mb-2">
                      {service.title}
                    </h3>
                    <p className="bubble-text text-2xl text-primary mb-3">
                      {service.price}
                    </p>
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
