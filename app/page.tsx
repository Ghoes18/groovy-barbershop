"use client"

import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Gallery } from "@/components/gallery"
import { Shop } from "@/components/shop"
import { Booking } from "@/components/booking"
import { Footer } from "@/components/footer"

export default function Home() {
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Smooth scroll behavior
    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault()
        const targetId = link.getAttribute('href')
        if (targetId && targetId !== '#') {
          const targetElement = document.querySelector(targetId)
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            })
          }
        }
      })
    })

    return () => {
      links.forEach(link => {
        link.removeEventListener('click', () => {})
      })
    }
  }, [])

  return (
    <motion.main 
      ref={mainRef}
      className="min-h-screen bg-white smooth-scroll"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      <Hero />
      <Services />
      <Gallery />
      <Shop />
      <Booking />
      <Footer />
      
      {/* Elementos decorativos */}
      <div className="fixed top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl pointer-events-none" />
      <div className="fixed top-40 right-20 w-16 h-16 bg-secondary/10 rounded-full blur-xl pointer-events-none" />
      <div className="fixed bottom-40 left-20 w-24 h-24 bg-primary/10 rounded-full blur-xl pointer-events-none" />
    </motion.main>
  )
}
