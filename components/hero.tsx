"use client"

import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export function Hero() {
  const smoothScrollToBooking = () => {
    const bookingSection = document.querySelector('#booking')
    if (bookingSection) {
      const targetPosition = bookingSection.offsetTop - 80 // Offset para o header
      const startPosition = window.pageYOffset
      const distance = targetPosition - startPosition
      const duration = 1200 // 1.2 segundos para scroll mais suave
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
    <section className="relative overflow-hidden bg-white h-screen flex items-center justify-center">
      <div className="container mx-auto px-4 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div 
            className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border-2 border-black mb-8"
            initial={{ y: -50, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.68, -0.55, 0.265, 1.55],
              delay: 0.2
            }}
            whileHover={{ 
              scale: 1.05,
              rotate: [0, -5, 5, 0],
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Sparkles className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="bubble-text text-sm text-secondary">Est. 2024</span>
          </motion.div>

          <motion.h1 
            className="bubble-text text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-secondary mb-8 leading-tight"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.2, 
              ease: [0.25, 0.46, 0.45, 0.94],
              delay: 0.4
            }}
          >
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
            >
              OBTÉM O TEU
            </motion.span>
            <br />
            <motion.span 
              className="text-primary"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              whileHover={{ 
                scale: 1.05,
                textShadow: "0 0 20px rgba(0,0,0,0.3)",
                transition: { duration: 0.2 }
              }}
            >
              CORTE!
            </motion.span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl lg:text-3xl text-foreground/80 max-w-3xl mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.25, 0.46, 0.45, 0.94],
              delay: 1.0
            }}
          >
            Entra na barbearia com a maior qualidade de cortes da zona! Servimos os cortes mais estilosos, com o preço mais barato!
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.25, 0.46, 0.45, 0.94],
              delay: 1.2,
              staggerChildren: 0.1
            }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                size="lg"
                className="bubble-text text-xl bg-primary hover:bg-primary/90 text-white cartoon-shadow border-2 border-black px-8 py-4"
                onClick={smoothScrollToBooking}
              >
                Marcar Corte
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                size="lg"
                variant="outline"
                className="bubble-text text-xl bg-white hover:bg-secondary hover:text-white text-secondary cartoon-shadow border-2 border-black px-8 py-4"
              >
                Ver Serviços
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div>
        <motion.div 
          className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 1.5, 
            ease: [0.175, 0.885, 0.32, 1.275],
            delay: 1.4
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-32 h-32 bg-primary/20 rounded-full blur-xl"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 1.5, 
            ease: [0.175, 0.885, 0.32, 1.275],
            delay: 1.6
          }}
        />
        
        {/* Elementos flutuantes subtis */}
        <motion.div 
          className="absolute top-1/3 left-1/4 w-8 h-8 bg-secondary/10 rounded-full blur-sm"
          animate={{ 
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-1/3 right-1/3 w-10 h-10 bg-primary/10 rounded-full blur-sm"
          animate={{ 
            y: [0, 15, 0],
            x: [0, -15, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>
    </section>
  )
}
