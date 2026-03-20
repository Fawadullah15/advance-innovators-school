'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { Heart, Users, Star } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Patience & Kindness',
    description: 'Teaching children the importance of patience in their journey.',
  },
  {
    icon: Users,
    title: 'Unity & Brotherhood',
    description: 'Building bonds of friendship and community among students.',
  },
  {
    icon: Star,
    title: 'Respect & Honor',
    description: 'Instilling respect for elders, teachers, and one another.',
  },
]

export function ValuesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      id="values"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Image with Golden Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/students-prayer.jpg"
          alt="Students in peaceful reflection"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a8a]/95 via-[#1e3a8a]/90 to-[#1e3a8a]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/50 via-transparent to-[#fbbf24]/10" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#fbbf24]/20 text-[#fbbf24] text-sm font-medium mb-6">
              Chapter Five
            </span>
            
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-6">
              Islamic & Moral
              <span className="text-[#fbbf24] block">Values</span>
            </h2>
            
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              We believe that true education encompasses both knowledge and character. 
              Our curriculum integrates Islamic teachings and moral values, nurturing 
              children who are not only academically strong but also compassionate, 
              respectful, and grounded in their faith.
            </p>

            <div className="space-y-4">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl glass-dark hover:bg-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#fbbf24]/20 flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-[#fbbf24]" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-white mb-1">
                      {value.title}
                    </h3>
                    <p className="text-white/70 text-sm">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Decorative Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative">
              {/* Central decorative element */}
              <div className="w-80 h-80 rounded-full border-2 border-[#fbbf24]/30 flex items-center justify-center">
                <div className="w-60 h-60 rounded-full border border-white/20 flex items-center justify-center">
                  <div className="w-40 h-40 rounded-full bg-gradient-to-br from-[#fbbf24]/30 to-[#fbbf24]/10 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <p className="font-heading font-bold text-4xl text-[#fbbf24]">AISS</p>
                      <p className="text-white/60 text-sm mt-1">Excellence</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute top-0 right-0 w-16 h-16 rounded-full bg-[#fbbf24]/20 backdrop-blur-sm animate-float" />
              <div className="absolute bottom-10 left-0 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm animate-float-delayed" />
              <div className="absolute top-1/2 -right-8 w-8 h-8 rounded-full bg-[#fbbf24]/30 animate-float" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
