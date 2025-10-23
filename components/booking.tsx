"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Star, 
  Users, 
  CheckCircle, 
  ArrowLeft, 
  ArrowRight,
  Sparkles,
  Crown,
  TrendingUp,
  Zap,
  Gift
} from "lucide-react"

// Dados das localizações
const locations = [
  {
    id: "santa-maria-feira",
    name: "Nuno's Barbershop Santa Maria da Feira",
    address: "Avenida 25 de Abril, Santa Maria da Feira",
    rating: 5.0,
    reviews: 258,
    status: "Aberto até 19:30",
    image: "🏢",
    description: "Estilo moderno e urbano com ambiente desportivo",
    features: ["TV com jogos", "Coleção de sneakers", "Ambiente jovem"]
  },
  {
    id: "nogueira-cravo",
    name: "Nuno's Barbershop Nogueira do Cravo",
    address: "Rua da República 45, Nogueira do Cravo, Oliveira de Azeméis",
    rating: 5.0,
    reviews: 214,
    status: "Aberto até 19:30",
    image: "🏛️",
    description: "Estilo clássico e elegante com ambiente vintage",
    features: ["Cadeiras vintage", "Mosaicos tradicionais", "Ambiente sofisticado"]
  }
]

// Dados dos serviços
const services = [
  // Serviços Individuais
  {
    id: "signature-cut",
    name: "Corte Assinatura",
    price: 45,
    description: "Corte de precisão com styling",
    badges: ["Mais Popular", "VIP"],
    icon: Crown
  },
  {
    id: "fade-taper",
    name: "Fade/Taper",
    price: 50,
    description: "Fade limpo com lineup",
    badges: ["Trending"],
    icon: TrendingUp
  },
  {
    id: "military-cut",
    name: "Corte Militar",
    price: 30,
    description: "Corte com máquina em todo o lado",
    badges: [],
    icon: Zap
  },
  {
    id: "kids-cut",
    name: "Corte Infantil",
    price: 35,
    description: "Para crianças até 12 anos",
    badges: [],
    icon: Gift
  },
  {
    id: "beard-trim",
    name: "Aparar Barba",
    price: 25,
    description: "Modelar e aparar",
    badges: [],
    icon: User
  },
  {
    id: "hot-towel-beard",
    name: "Barba com Toalha Quente",
    price: 40,
    description: "Barba tradicional com navalha",
    badges: ["VIP"],
    icon: Crown
  },
  {
    id: "executive",
    name: "O Executivo",
    price: 85,
    description: "Pacote VIP completo",
    badges: ["VIP", "Premium"],
    icon: Crown
  },
  // Serviços Combinados
  {
    id: "cut-beard",
    name: "Corte + Barba",
    price: 65,
    originalPrice: 70,
    description: "Corte + Barba",
    badges: ["Poupança"],
    icon: Gift
  },
  {
    id: "fade-beard",
    name: "Fade + Barba",
    price: 70,
    originalPrice: 75,
    description: "Fade + Barba",
    badges: ["Poupança"],
    icon: Gift
  },
  {
    id: "cut-beard-premium",
    name: "Corte + Barba Premium",
    price: 80,
    originalPrice: 85,
    description: "Corte + Barba Premium",
    badges: ["Poupança", "Premium"],
    icon: Crown
  },
  {
    id: "fade-beard-premium",
    name: "Fade + Barba Premium",
    price: 85,
    originalPrice: 90,
    description: "Fade + Barba Premium",
    badges: ["Poupança", "Premium"],
    icon: Crown
  }
]

// Dados dos profissionais
const barbers = [
  {
    id: "joao-silva",
    name: "João Silva",
    specialty: "Especialista em Fades & Cortes Clássicos",
    rating: 4.9,
    clients: 500,
    available: true,
    avatar: "👨🏾‍🦱"
  },
  {
    id: "miguel-santos",
    name: "Miguel Santos",
    specialty: "Especialista em Estilos Modernos",
    rating: 4.8,
    clients: 400,
    available: true,
    avatar: "👨🏻"
  },
  {
    id: "ricardo-rodrigues",
    name: "Ricardo Rodrigues",
    specialty: "Especialista em Barbas & Cuidados",
    rating: 4.9,
    clients: 350,
    available: false,
    avatar: "👨🏽"
  },
  {
    id: "antonio-ferreira",
    name: "António Ferreira",
    specialty: "Especialista em Designs & Tendências",
    rating: 4.7,
    clients: 300,
    available: true,
    avatar: "👨🏼"
  }
]

// Horários disponíveis
const timeSlots = [
  "09:00", "10:00", "11:00", "12:00", "13:00", 
  "14:00", "15:00", "16:00", "17:00", "18:00"
]

// Variantes de animação
const stepVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 }
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  hover: { y: -4, transition: { duration: 0.2 } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const stepIndicatorVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
  completed: { scale: 1.1, opacity: 1 }
}

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

const titleVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1 }
}

const badgeVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1 }
}

const inputVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
  focus: { scale: 1.02 }
}

export function Booking() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    location: "",
    service: "",
    barber: "",
    date: "",
    time: "",
    phone: "",
    name: "",
    email: ""
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  
  const stepRef = useRef<HTMLDivElement>(null)

  // Animação entre etapas
  useEffect(() => {
    if (stepRef.current) {
      stepRef.current.style.opacity = "0"
      stepRef.current.style.transform = "translateX(20px)"
      
      setTimeout(() => {
        if (stepRef.current) {
          stepRef.current.style.transition = "all 0.3s ease"
          stepRef.current.style.opacity = "1"
          stepRef.current.style.transform = "translateX(0)"
        }
      }, 50)
    }
  }, [currentStep])

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}
    
    switch (step) {
      case 1:
        if (!formData.location) {
          newErrors.location = "Por favor, seleciona uma localização"
        }
        break
      case 2:
        if (!formData.service) {
          newErrors.service = "Por favor, seleciona um serviço"
        }
        break
      case 3:
        if (!formData.barber) {
          newErrors.barber = "Por favor, escolhe um barbeiro"
        }
        break
      case 4:
        if (!formData.date) {
          newErrors.date = "Por favor, seleciona uma data"
        }
        if (!formData.time) {
          newErrors.time = "Por favor, escolhe um horário"
        }
        break
      case 5:
        if (!formData.phone) {
          newErrors.phone = "Por favor, introduz o teu número de telemóvel"
        } else if (!/^[0-9+\-\s()]+$/.test(formData.phone)) {
          newErrors.phone = "Número de telemóvel inválido"
        }
        if (!formData.name) {
          newErrors.name = "Por favor, introduz o teu nome"
        }
        if (!formData.email) {
          newErrors.email = "Por favor, introduz o teu email"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          newErrors.email = "Email inválido"
        }
        break
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 5))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (!validateStep(5)) return
    
    setIsSubmitting(true)
    
    // Simular submissão
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
    
    console.log("Booking submitted:", formData)
    alert("🎉 Marcação confirmada! Receberás uma mensagem de confirmação em breve.")
    
    setIsSubmitting(false)
  }

  const getSelectedLocation = () => locations.find(l => l.id === formData.location)
  const getSelectedService = () => services.find(s => s.id === formData.service)
  const getSelectedBarber = () => barbers.find(b => b.id === formData.barber)

  const renderStepIndicator = () => (
    <div className="flex justify-center mb-6 sm:mb-8">
      <motion.div 
        className="flex items-center space-x-2 sm:space-x-4 flex-wrap justify-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {[1, 2, 3, 4, 5].map((step) => (
          <motion.div 
            key={step} 
            className="flex items-center"
            variants={stepIndicatorVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div 
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-sm sm:text-lg ${
                step <= currentStep 
                  ? "bg-primary text-white" 
                  : "bg-gray-200 text-gray-500"
              }`}
              animate={step < currentStep ? "completed" : "visible"}
              variants={stepIndicatorVariants}
            >
              <AnimatePresence mode="wait">
                {step < currentStep ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    <CheckCircle className="w-4 h-4 sm:w-6 sm:h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="number"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    {step}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            {step < 5 && (
              <motion.div 
                className={`w-8 sm:w-16 h-1 mx-1 sm:mx-2 ${
                  step < currentStep ? "bg-primary" : "bg-gray-200"
                }`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              />
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )

  const renderLocationSelection = () => (
    <div className="space-y-4">
      <motion.div 
        className="text-center mb-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h3 
          className="bubble-text text-2xl text-secondary mb-2"
          variants={titleVariants}
        >
          Escolhe a Localização
        </motion.h3>
        <motion.p 
          className="text-base text-foreground/80"
          variants={textVariants}
        >
          Seleciona a nossa barbearia mais conveniente para ti
        </motion.p>
      </motion.div>
      
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {locations.map((location, index) => {
          const isSelected = formData.location === location.id
          
          return (
            <motion.div
              key={location.id}
              variants={cardVariants}
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-200 ${
                  isSelected 
                    ? "border-primary border-2 sm:border-4 bg-primary/5" 
                    : "border-2 border-gray-200 hover:border-primary/50"
                }`}
                onClick={() => setFormData({ ...formData, location: location.id })}
              >
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="text-3xl sm:text-4xl">{location.image}</div>
                  <div className="flex-1 min-w-0">
                    <h4 className="bubble-text text-lg sm:text-xl text-secondary mb-1 sm:mb-2 truncate">{location.name}</h4>
                    <p className="text-xs sm:text-sm text-foreground/70 mb-1 sm:mb-2">{location.address}</p>
                    <p className="text-xs sm:text-sm text-foreground/80 mb-2 sm:mb-3">{location.description}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-bold">{location.rating}</span>
                      <span className="text-sm text-foreground/70">({location.reviews} avaliações)</span>
                    </div>
                    <Badge className="bg-green-500 text-white">{location.status}</Badge>
                  </div>
                  
                  <motion.div 
                    className="flex flex-wrap gap-2"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                  >
                    {location.features.map((feature, index) => (
                      <motion.div
                        key={feature}
                        variants={badgeVariants}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Badge className="text-xs bg-blue-100 text-blue-800">
                          {feature}
                        </Badge>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </CardContent>
            </Card>
            </motion.div>
          )
        })}
      </motion.div>
      
      {errors.location && (
        <p className="text-red-500 text-center">{errors.location}</p>
      )}
    </div>
  )

  const renderServiceSelection = () => (
    <div className="space-y-4">
      <motion.div 
        className="text-center mb-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h3 
          className="bubble-text text-2xl text-secondary mb-2"
          variants={titleVariants}
        >
          Escolhe o Teu Serviço
        </motion.h3>
        <motion.p 
          className="text-base text-foreground/80"
          variants={textVariants}
        >
          Seleciona o serviço perfeito para ti
        </motion.p>
      </motion.div>
      
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {services.map((service, index) => {
          const Icon = service.icon
          const isSelected = formData.service === service.id
          const hasDiscount = service.originalPrice && service.originalPrice > service.price
          
          return (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-200 ${
                  isSelected 
                    ? "border-primary border-2 sm:border-4 bg-primary/5" 
                    : "border-2 border-gray-200 hover:border-primary/50"
                }`}
                onClick={() => setFormData({ ...formData, service: service.id })}
              >
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary shrink-0" />
                    <div className="min-w-0">
                      <h4 className="bubble-text text-base sm:text-xl text-secondary truncate">{service.name}</h4>
                      <p className="text-xs sm:text-sm text-foreground/70">{service.description}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <div className="bubble-text text-lg sm:text-2xl text-primary font-bold">
                      {service.price}€
                    </div>
                    {hasDiscount && (
                      <div className="text-xs sm:text-sm text-gray-500 line-through">
                        {service.originalPrice}€
                      </div>
                    )}
                  </div>
                </div>
                
                <motion.div 
                  className="flex flex-wrap gap-2"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                >
                  {service.badges.map((badge, index) => (
                    <motion.div
                      key={badge}
                      variants={badgeVariants}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Badge 
                        className={`text-xs ${
                          badge === "VIP" || badge === "Premium" 
                            ? "bg-yellow-500 text-black" 
                            : badge === "Mais Popular"
                            ? "bg-red-500 text-white"
                            : badge === "Trending"
                            ? "bg-blue-500 text-white"
                            : "bg-green-500 text-white"
                        }`}
                      >
                        {badge}
                      </Badge>
                    </motion.div>
                  ))}
                </motion.div>
              </CardContent>
            </Card>
            </motion.div>
          )
        })}
      </motion.div>
      
      {errors.service && (
        <p className="text-red-500 text-center">{errors.service}</p>
      )}
    </div>
  )

  const renderBarberSelection = () => (
    <div className="space-y-4">
      <motion.div 
        className="text-center mb-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h3 
          className="bubble-text text-2xl text-secondary mb-2"
          variants={titleVariants}
        >
          Escolhe o Teu Barbeiro
        </motion.h3>
        <motion.p 
          className="text-base text-foreground/80"
          variants={textVariants}
        >
          Nossos especialistas estão prontos para te servir
        </motion.p>
      </motion.div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {barbers.map((barber) => {
          const isSelected = formData.barber === barber.id
          const isUnavailable = !barber.available
          
          return (
            <Card 
              key={barber.id}
              className={`cursor-pointer transition-all duration-200 ${
                isUnavailable 
                  ? "opacity-50 cursor-not-allowed" 
                  : isSelected 
                    ? "border-primary border-2 sm:border-4 bg-primary/5" 
                    : "border-2 border-gray-200 hover:border-primary/50 hover:scale-105"
              }`}
              onClick={() => !isUnavailable && setFormData({ ...formData, barber: barber.id })}
            >
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="text-3xl sm:text-4xl shrink-0">{barber.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <h4 className="bubble-text text-base sm:text-xl text-secondary truncate">{barber.name}</h4>
                    <p className="text-xs sm:text-sm text-foreground/70">{barber.specialty}</p>
                  </div>
                  {isUnavailable && (
                    <Badge className="bg-red-500 text-white text-xs sm:text-sm shrink-0">Indisponível</Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="font-bold">{barber.rating}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    <Users className="w-4 h-4" />
                    <span>{barber.clients}+ clientes</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
      
      {errors.barber && (
        <p className="text-red-500 text-center">{errors.barber}</p>
      )}
    </div>
  )

  const renderDateTimeSelection = () => (
    <div className="space-y-4">
      <motion.div 
        className="text-center mb-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h3 
          className="bubble-text text-2xl text-secondary mb-2"
          variants={titleVariants}
        >
          Escolhe Data e Hora
        </motion.h3>
        <motion.p 
          className="text-base text-foreground/80"
          variants={textVariants}
        >
          Seleciona quando queres o teu corte
        </motion.p>
      </motion.div>
      
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="space-y-3 sm:space-y-4"
          variants={inputVariants}
        >
          <motion.div
            variants={textVariants}
            className="flex items-center gap-2"
          >
            <Label className="bubble-text text-base sm:text-lg text-secondary flex items-center gap-2">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
              Data
            </Label>
          </motion.div>
          <motion.div
            variants={inputVariants}
            whileFocus="focus"
          >
            <Input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="border-2 border-black h-10 sm:h-12"
              min={new Date().toISOString().split('T')[0]}
            />
          </motion.div>
          {errors.date && (
            <motion.p 
              className="text-red-500 text-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {errors.date}
            </motion.p>
          )}
        </motion.div>
        
        <motion.div 
          className="space-y-3 sm:space-y-4"
          variants={inputVariants}
        >
          <motion.div
            variants={textVariants}
            className="flex items-center gap-2"
          >
            <Label className="bubble-text text-base sm:text-lg text-secondary flex items-center gap-2">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              Hora
            </Label>
          </motion.div>
          <motion.div 
            className="grid grid-cols-3 sm:grid-cols-2 gap-2"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {timeSlots.map((time, index) => (
              <motion.div
                key={time}
                variants={badgeVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={formData.time === time ? "default" : "outline"}
                  className={`h-8 sm:h-12 text-xs sm:text-base ${
                    formData.time === time 
                      ? "bg-primary text-white" 
                      : "border-2 border-gray-200 hover:border-primary"
                  }`}
                  onClick={() => setFormData({ ...formData, time })}
                >
                  {time}
                </Button>
              </motion.div>
            ))}
          </motion.div>
          {errors.time && (
            <motion.p 
              className="text-red-500 text-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {errors.time}
            </motion.p>
          )}
        </motion.div>
      </motion.div>
    </div>
  )

  const renderContactInfo = () => {
    const selectedLocation = getSelectedLocation()
    const selectedService = getSelectedService()
    const selectedBarber = getSelectedBarber()
    
    return (
      <div className="space-y-4">
        <motion.div 
          className="text-center mb-6"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h3 
            className="bubble-text text-2xl text-secondary mb-2"
            variants={titleVariants}
          >
            Confirma os Teus Dados
          </motion.h3>
          <motion.p 
            className="text-base text-foreground/80"
            variants={textVariants}
          >
            Revisa a tua marcação antes de confirmar
          </motion.p>
        </motion.div>
        
        {/* Resumo da marcação */}
        <Card className="border-2 border-primary bg-primary/5">
          <CardHeader>
            <CardTitle className="bubble-text text-xl text-secondary">Resumo da Marcação</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Localização:</span>
              <span>{selectedLocation?.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-semibold">Serviço:</span>
              <span>{selectedService?.name} - {selectedService?.price}€</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-semibold">Barbeiro:</span>
              <span>{selectedBarber?.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-semibold">Data:</span>
              <span>{formData.date}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-semibold">Hora:</span>
              <span>{formData.time}</span>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total:</span>
                <span className="text-primary">{selectedService?.price}€</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Formulário de contacto */}
        <motion.div 
          className="space-y-3 sm:space-y-4"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
            variants={staggerContainer}
          >
            <motion.div 
              className="space-y-2"
              variants={inputVariants}
            >
              <motion.div
                variants={textVariants}
                className="flex items-center gap-2"
              >
                <Label className="bubble-text text-base sm:text-lg text-secondary flex items-center gap-2">
                  <User className="w-4 h-4 sm:w-5 sm:h-5" />
                  Nome Completo
                </Label>
              </motion.div>
              <motion.div
                variants={inputVariants}
                whileFocus="focus"
              >
                <Input
                  placeholder="João Silva"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="border-2 border-black h-10 sm:h-12"
                />
              </motion.div>
              {errors.name && (
                <motion.p 
                  className="text-red-500 text-sm"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.name}
                </motion.p>
              )}
            </motion.div>
            
            <motion.div 
              className="space-y-2"
              variants={inputVariants}
            >
              <motion.div
                variants={textVariants}
                className="flex items-center gap-2"
              >
                <Label className="bubble-text text-base sm:text-lg text-secondary flex items-center gap-2">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  Telemóvel
                </Label>
              </motion.div>
              <motion.div
                variants={inputVariants}
                whileFocus="focus"
              >
                <Input
                  placeholder="+351 234 567 890"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="border-2 border-black h-10 sm:h-12"
                />
              </motion.div>
              {errors.phone && (
                <motion.p 
                  className="text-red-500 text-sm"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.phone}
                </motion.p>
              )}
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="space-y-2"
            variants={inputVariants}
          >
            <motion.div
              variants={textVariants}
            >
              <Label className="bubble-text text-base sm:text-lg text-secondary">Email</Label>
            </motion.div>
            <motion.div
              variants={inputVariants}
              whileFocus="focus"
            >
              <Input
                type="email"
                placeholder="joao@exemplo.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="border-2 border-black h-10 sm:h-12"
              />
            </motion.div>
            {errors.email && (
              <motion.p 
                className="text-red-500 text-sm"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {errors.email}
              </motion.p>
            )}
          </motion.div>
        </motion.div>
      </div>
    )
  }

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderLocationSelection()
      case 2: return renderServiceSelection()
      case 3: return renderBarberSelection()
      case 4: return renderDateTimeSelection()
      case 5: return renderContactInfo()
      default: return null
    }
  }

  return (
    <section id="booking" className="py-16 md:py-24 bg-white relative">
      {/* Confetti Effect */}
      {showConfetti && (
        <motion.div 
          className="fixed inset-0 pointer-events-none z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <motion.div
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: [0, 1.2, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Sparkles className="w-12 h-12 text-yellow-500" />
            </motion.div>
          </div>
          {/* Confetti particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ 
                scale: [0, 1, 0],
                opacity: [1, 1, 0],
                y: [0, -100],
                rotate: [0, 360]
              }}
              transition={{ 
                duration: 2,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            />
          ))}
        </motion.div>
      )}
      
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.h2 
            className="bubble-text text-3xl md:text-4xl lg:text-5xl text-secondary mb-3"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          >
            MARCA O TEU <span className="text-primary">LUGAR</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-foreground/80 max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 }}
          >
            Não esperes! Reserva a tua transformação hoje.
          </motion.p>
          
          {/* Banner de urgência */}
          <motion.div 
            className="mt-4 inline-flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.68, -0.55, 0.265, 1.55], delay: 0.6 }}
          >
            <Zap className="w-3 h-3" />
            Apenas 3 vagas restantes hoje!
          </motion.div>
          
          {/* Prova social */}
          <motion.div 
            className="mt-3 text-sm text-foreground/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Users className="w-4 h-4 inline mr-1" />
            47 pessoas marcaram hoje
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        >
          <Card className="max-w-4xl border-2 border-black cartoon-shadow bg-white mx-2 sm:mx-auto">
            <motion.div 
              className="bg-primary text-white border-b-2 border-black p-4 sm:p-6 rounded-t-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.5 }}
            >
              <h2 className="bubble-text text-lg sm:text-xl lg:text-2xl text-center text-white">
                Agendar Corte - Etapa {currentStep} de 5
              </h2>
            </motion.div>
          <CardContent className="p-4 sm:p-6">
            {renderStepIndicator()}
            
            <div ref={stepRef} className="min-h-[300px] sm:min-h-[350px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  {renderCurrentStep()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navegação */}
            <motion.div 
              className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0 mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="flex items-center justify-center gap-2 border-2 border-black w-full sm:w-auto"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Anterior
                </Button>
              </motion.div>
              
              {currentStep < 5 ? (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={nextStep}
                    className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white border-2 border-black w-full sm:w-auto"
                  >
                    Seguinte
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white border-2 border-black w-full sm:w-auto"
                  >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      A confirmar...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Confirmar Marcação
                    </>
                  )}
                </Button>
                </motion.div>
              )}
            </motion.div>
          </CardContent>
        </Card>
        </motion.div>
      </div>
    </section>
  )
}
