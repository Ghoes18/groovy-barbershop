"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

const products = [
  {
    name: "Pomada Premium",
    price: "18€",
    image: "/cera-removebg-preview-241x300.png",
    description: "Forte fixação, brilho natural",
  },
  {
    name: "Óleo de Barba Fresco",
    price: "22€",
    image: "/cera-removebg-preview-241x300.png",
    description: "Nutre e suaviza a tua barba",
  },
  {
    name: "Argila Fixe",
    price: "16€",
    image: "/cera-removebg-preview-241x300.png",
    description: "Acabamento mate, fixação flexível",
  },
  {
    name: "Champô Slick",
    price: "14€",
    image: "/cera-removebg-preview-241x300.png",
    description: "Limpa e refresca diariamente",
  },
  {
    name: "Spray de Estilo",
    price: "20€",
    image: "/cera-removebg-preview-241x300.png",
    description: "Fixação do estilo durante todo o dia",
  },
  {
    name: "Kit de Tratamento",
    price: "45€",
    image: "/cera-removebg-preview-241x300.png",
    description: "Essenciais completos de cuidado",
  },
]

export function Shop() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" })

  return (
    <section ref={sectionRef} id="shop" className="py-16 md:py-24 bg-white">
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
            LOJA <motion.span
              className="text-primary"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
            >
              PREMIUM
            </motion.span>
          </motion.h2>
          <motion.p
            className="text-lg text-foreground/80 max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Leva os nossos produtos premium de tratamento para casa!
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {products.map((product, index) => (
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
                <CardContent className="p-6">
                  <div className="text-center">
                    <motion.div
                      className="mb-4"
                      whileHover={{ 
                        scale: 1.05,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-24 h-24 mx-auto object-contain"
                      />
                    </motion.div>
                    <div className="mb-2">
                      <h3 className="bubble-text text-lg text-secondary mb-1">
                        {product.name}
                      </h3>
                      <p className="bubble-text text-2xl text-primary mb-3">
                        {product.price}
                      </p>
                      <p className="text-sm text-foreground/70 leading-relaxed mb-4">
                        {product.description}
                      </p>
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white cartoon-shadow border-2 border-black">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Adicionar
                    </Button>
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