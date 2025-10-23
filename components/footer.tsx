"use client"

import { useEffect, useRef } from "react"
import { motion, useInView } from "motion/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Scissors, Instagram, Facebook, Twitter } from "lucide-react"

// Registrar o ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const sectionsRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)
  const copyrightRef = useRef<HTMLDivElement>(null)
      const isInView = useInView(footerRef, { once: true, margin: "-50px" })

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animação do logo
      gsap.fromTo(logoRef.current,
        { 
          y: 50, 
          opacity: 0,
          scale: 0.8
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: logoRef.current,
                start: "top 90%",
                end: "bottom 10%",
                toggleActions: "play none none none"
              }
        }
      )

      // Animação das seções
      const sections = sectionsRef.current?.children
      if (sections) {
        gsap.fromTo(sections,
          {
            y: 50,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.2,
            ease: "power2.out",
                scrollTrigger: {
                  trigger: sectionsRef.current,
                  start: "top 85%",
                  end: "bottom 15%",
                  toggleActions: "play none none none"
                }
          }
        )
      }

      // Animação das redes sociais
      const socialLinks = socialRef.current?.children
      if (socialLinks) {
        gsap.fromTo(socialLinks,
          {
            scale: 0,
            opacity: 0,
            rotation: 180
          },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.7)",
                scrollTrigger: {
                  trigger: socialRef.current,
                  start: "top 90%",
                  end: "bottom 10%",
                  toggleActions: "play none none none"
                }
          }
        )
      }

      // Animação do copyright
      gsap.fromTo(copyrightRef.current,
        {
          y: 30,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
              scrollTrigger: {
                trigger: copyrightRef.current,
                start: "top 90%",
                end: "bottom 10%",
                toggleActions: "play none none none"
              }
        }
      )

    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <motion.footer 
      ref={footerRef}
      className="bg-secondary text-white border-t-2 border-black py-4"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          ref={sectionsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div 
              ref={logoRef}
              className="flex items-center gap-2 mb-3"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="bg-primary p-2 rounded-full"
                whileHover={{ 
                  rotate: 360,
                  scale: 1.1,
                  transition: { duration: 0.5 }
                }}
              >
                <Scissors className="w-5 h-5 text-white rotate-45" />
              </motion.div>
              <motion.h3 
                className="bubble-text text-lg text-white"
                whileHover={{ color: "#3b82f6" }}
              >
                NUNOS BARBERSHOP
              </motion.h3>
            </motion.div>
            <motion.p 
              className="text-white/80 leading-relaxed text-sm"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              A barbearia com mais qualidade de cortes da zona!
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.h4 
              className="bubble-text text-lg text-white mb-3"
              whileHover={{ scale: 1.05 }}
            >
              Horários
            </motion.h4>
            <motion.div 
              className="space-y-1 text-white/80 text-sm"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: 0.8 }}
              >
                Segunda - Sexta: 9h - 20h
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: 0.9 }}
              >
                Sábado: 10h - 18h
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: 1 }}
              >
                Domingo: 11h - 17h
              </motion.p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.h4 
              className="bubble-text text-lg text-white mb-3"
              whileHover={{ scale: 1.05 }}
            >
              Contacto
            </motion.h4>
            <motion.div 
              className="space-y-1 text-white/80 text-sm mb-3"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: 1 }}
              >
                Rua da República 45, Nogueira do Cravo
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: 1.1 }}
              >
                Oliveira de Azeméis, Portugal
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: 1.2 }}
              >
                +351 234 567 890
              </motion.p>
            </motion.div>
            <motion.div 
              ref={socialRef}
              className="flex gap-3"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Twitter, href: "#", label: "Twitter" }
              ].map((social, index) => (
                <motion.a 
                  key={social.label}
                  href={social.href} 
                  className="bg-primary p-2 rounded-full hover:bg-primary/90 transition-colors" 
                  aria-label={social.label}
                  whileHover={{ 
                    scale: 1.2,
                    rotate: 360,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 + (index * 0.1) }}
                >
                  <social.icon className="w-4 h-4 text-white" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div 
          ref={copyrightRef}
          className="border-t border-white/20 pt-6 text-center text-white/60"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <motion.p 
            className="bubble-text text-sm"
            whileHover={{ scale: 1.05 }}
          >
            © 2025 NUNOS BARBERSHOP. Todos os direitos reservados. Mantém-te fixe! ✌️
          </motion.p>
        </motion.div>
      </div>
    </motion.footer>
  )
}
