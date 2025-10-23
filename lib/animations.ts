// Dynamic imports for GSAP to avoid SSR issues
let gsap: any = null
let ScrollTrigger: any = null

// Initialize GSAP on client side
const initGSAP = async () => {
  if (typeof window !== 'undefined' && !gsap) {
    const gsapModule = await import("gsap")
    const scrollTriggerModule = await import("gsap/ScrollTrigger")
    
    gsap = gsapModule.gsap
    ScrollTrigger = scrollTriggerModule.ScrollTrigger
    
    // Registrar o ScrollTrigger
    gsap.registerPlugin(ScrollTrigger)
  }
  return { gsap, ScrollTrigger }
}

// Configurações padrão para diferentes tipos de animação
export const animationConfigs = {
  // Animação de entrada simples
  fadeInUp: {
    from: { opacity: 0, y: 30 },
    to: { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
    scrollTrigger: {
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none none"
    }
  },

  // Animação de entrada com escala
  fadeInScale: {
    from: { opacity: 0, scale: 0.8 },
    to: { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" },
    scrollTrigger: {
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none none"
    }
  },

  // Animação de entrada com rotação
  fadeInRotate: {
    from: { opacity: 0, rotation: -10 },
    to: { opacity: 1, rotation: 0, duration: 0.7, ease: "power2.out" },
    scrollTrigger: {
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none none"
    }
  },

  // Animação de stagger para múltiplos elementos
  staggerFadeIn: {
    from: { opacity: 0, y: 30 },
    to: { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" },
    scrollTrigger: {
      start: "top 70%",
      end: "bottom 30%",
      toggleActions: "play none none none"
    }
  },

  // Animação de parallax
  parallax: {
    from: {},
    to: { yPercent: -50, ease: "none" },
    scrollTrigger: {
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  }
}

// Helper para criar animações padronizadas
export const createScrollAnimation = async (
  element: any,
  config: keyof typeof animationConfigs,
  customOptions: any = {}
) => {
  const { gsap } = await initGSAP()
  if (!gsap || !element) return null
  
  const baseConfig = animationConfigs[config]
  
  const scrollTriggerConfig = {
    ...baseConfig.scrollTrigger,
    trigger: element,
    ...(customOptions.scrollTrigger || {})
  }
  
  return gsap.fromTo(element, 
    baseConfig.from || {},
    {
      ...baseConfig.to,
      ...customOptions,
      scrollTrigger: scrollTriggerConfig
    }
  )
}

// Helper para criar timelines complexas
export const createTimeline = async (elements: {
  trigger: any,
  animations: Array<{
    target: any,
    config: any,
    delay?: number
  }>
}) => {
  const { gsap } = await initGSAP()
  if (!gsap || !elements.trigger) return null
  
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: elements.trigger,
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none none"
    }
  })

  elements.animations.forEach(({ target, config, delay = 0 }) => {
    if (target) {
      tl.fromTo(target, 
        { opacity: 0, y: 30 },
        { ...config, delay },
        delay
      )
    }
  })

  return tl
}

// Configurações responsivas
export const getResponsiveConfig = () => {
  // Check if we're on the client side
  if (typeof window === 'undefined') {
    // Return default values for server-side rendering
    return {
      duration: 0.6,
      stagger: 0.1,
      yOffset: 30,
      scale: 0.8
    }
  }
  
  const isMobile = window.innerWidth < 768
  const isTablet = window.innerWidth < 1024
  
  return {
    duration: isMobile ? 0.4 : isTablet ? 0.5 : 0.6,
    stagger: isMobile ? 0.05 : 0.1,
    yOffset: isMobile ? 20 : 30,
    scale: isMobile ? 0.9 : 0.8
  }
}

// Helper para animações de hover otimizadas
export const createHoverAnimation = async (
  element: any,
  hoverConfig: any,
  leaveConfig: any = {}
) => {
  const { gsap } = await initGSAP()
  if (!gsap || !element || typeof element === 'string') return null
  
  const hoverTween = gsap.to(element, {
    ...hoverConfig,
    duration: 0.2,
    ease: "power2.out",
    paused: true
  })

  const leaveTween = gsap.to(element, {
    ...leaveConfig,
    duration: 0.2,
    ease: "power2.out",
    paused: true
  })

  if (element && typeof element === 'object' && 'addEventListener' in element) {
    const htmlElement = element as HTMLElement
    htmlElement.addEventListener('mouseenter', () => hoverTween.play())
    htmlElement.addEventListener('mouseleave', () => leaveTween.play())
  }

  return { hoverTween, leaveTween }
}

// Cleanup helper
export const cleanupAnimations = async (context: any) => {
  return () => context?.revert?.()
}
