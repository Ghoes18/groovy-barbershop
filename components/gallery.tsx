"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, User, Calendar, Eye, Heart } from "lucide-react"

const galleryItems = [
  {
    id: 1,
    image: "/placeholder.jpg",
    title: "Fade Moderno",
    description: "Fade perfeito com transição suave",
    barber: "João Silva",
    rating: 5.0,
    date: "2024-01-15",
    tags: ["Fade", "Moderno", "Precisão"]
  },
  {
    id: 2,
    image: "/placeholder.jpg",
    title: "Corte Clássico",
    description: "Estilo atemporal e elegante",
    barber: "Miguel Santos",
    rating: 4.9,
    date: "2024-01-14",
    tags: ["Clássico", "Elegante", "Atemporal"]
  },
  {
    id: 3,
    image: "/placeholder.jpg",
    title: "Barba Esculpida",
    description: "Barba modelada com precisão",
    barber: "Ricardo Rodrigues",
    rating: 5.0,
    date: "2024-01-13",
    tags: ["Barba", "Escultura", "Precisão"]
  },
  {
    id: 4,
    image: "/placeholder.jpg",
    title: "Corte Militar",
    description: "Corte limpo e profissional",
    barber: "António Ferreira",
    rating: 4.8,
    date: "2024-01-12",
    tags: ["Militar", "Profissional", "Limpo"]
  },
  {
    id: 5,
    image: "/placeholder.jpg",
    title: "Fade + Barba",
    description: "Combo completo de estilo",
    barber: "João Silva",
    rating: 5.0,
    date: "2024-01-11",
    tags: ["Fade", "Barba", "Combo"]
  },
  {
    id: 6,
    image: "/placeholder.jpg",
    title: "Corte Infantil",
    description: "Corte divertido para os mais pequenos",
    barber: "Miguel Santos",
    rating: 4.9,
    date: "2024-01-10",
    tags: ["Infantil", "Divertido", "Criança"]
  },
  {
    id: 7,
    image: "/placeholder.jpg",
    title: "Design Criativo",
    description: "Arte capilar personalizada",
    barber: "António Ferreira",
    rating: 4.7,
    date: "2024-01-09",
    tags: ["Design", "Criativo", "Arte"]
  },
  {
    id: 8,
    image: "/placeholder.jpg",
    title: "Barba Premium",
    description: "Tratamento completo com toalha quente",
    barber: "Ricardo Rodrigues",
    rating: 5.0,
    date: "2024-01-08",
    tags: ["Premium", "Toalha Quente", "Tratamento"]
  },
]

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" })
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const smoothScrollToBooking = () => {
    const bookingSection = document.querySelector('#booking')
    if (bookingSection) {
      const targetPosition = bookingSection.offsetTop - 80 // Offset para o header
      const startPosition = window.pageYOffset
      const distance = targetPosition - startPosition
      const duration = 1000 // 1 segundo para scroll mais suave
      let start = null

      const animation = (currentTime: number) => {
        if (start === null) start = currentTime
        const timeElapsed = currentTime - start
        const run = easeInOutQuad(timeElapsed, startPosition, distance, duration)
        window.scrollTo(0, run)
        if (timeElapsed < duration) requestAnimationFrame(animation)
      }

      const easeInOutQuad = (t: number, b: number, c: number, d: number) => {
        t /= d / 2
        if (t < 1) return c / 2 * t * t + b
        t--
        return -c / 2 * (t * (t - 2) - 1) + b
      }

      requestAnimationFrame(animation)
    }
  }

  return (
    <section ref={sectionRef} id="gallery" className="py-16 md:py-24 bg-white">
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
            O NOSSO <motion.span
              className="text-primary"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
            >
              TRABALHO
            </motion.span>
          </motion.h2>
          <motion.p
            className="text-lg text-foreground/80 max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Vê alguns dos cortes que já fizemos e inspira-te para o teu próximo estilo!
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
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
              onHoverStart={() => setHoveredCard(item.id)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              <Card className="border-2 border-black cartoon-shadow hover-lift transition-transform bg-white h-full relative z-10 overflow-hidden group">
                <div className="aspect-square relative overflow-hidden">
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.3 }
                    }}
                  />
                  
                  {/* Overlay de interação */}
                  <AnimatePresence>
                    {hoveredCard === item.id && (
                      <motion.div
                        className="absolute inset-0 bg-black/40 flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex gap-2">
                          <motion.button
                            className="bg-white/20 backdrop-blur-sm p-2 rounded-full text-white hover:bg-white/30 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Eye className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            className="bg-white/20 backdrop-blur-sm p-2 rounded-full text-white hover:bg-white/30 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Heart className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Rating overlay */}
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-bold text-secondary">{item.rating}</span>
                  </div>
                </div>

                <CardContent className="p-4">
                  <h3 className="bubble-text text-lg text-secondary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground/70 mb-3 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3 text-foreground/60" />
                      <span className="text-xs text-foreground/80">{item.barber}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-foreground/60" />
                      <span className="text-xs text-foreground/80">{item.date}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag, tagIndex) => (
                      <Badge
                        key={tagIndex}
                        variant="secondary"
                        className="text-xs px-2 py-1 bg-primary/10 text-primary border border-primary/20"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h3 className="bubble-text text-2xl text-secondary mb-3">
            Queres ser o Próximo?
          </h3>
          <p className="text-lg text-foreground/80 mb-6 max-w-xl mx-auto">
            Marca o teu corte e deixa-nos criar o estilo perfeito para ti!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg cartoon-shadow border-2 border-black hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={smoothScrollToBooking}
            >
              Marcar Corte
            </motion.button>
            <motion.a
              href="#services"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-secondary rounded-lg cartoon-shadow border-2 border-black hover:bg-secondary hover:text-white transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ver Serviços
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}