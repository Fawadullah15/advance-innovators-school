'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { Quote } from 'lucide-react'

export function PrincipalSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      id="principal"
      className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-[#1e3a8a] via-[#1e40af] to-[#2563eb]"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/pattern.svg')] opacity-5" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-[#fbbf24]/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Principal Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative">
              {/* Image Container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/principal.jpg"
                  alt="Engr Waqas Sabir Khattak - Principal"
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border-2 border-[#fbbf24]/30 rounded-3xl" />
              <div className="absolute -inset-8 border border-white/10 rounded-3xl" />
              
              {/* Name Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 -right-6 md:right-auto md:-left-6 glass rounded-2xl p-4 shadow-xl"
              >
                <p className="font-heading font-bold text-[#0f172a]">Engr Waqas Sabir Khattak</p>
                <p className="text-sm text-[#64748b]">Principal</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Message Card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6">
              Chapter Three
            </span>
            
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white leading-tight mb-8">
              Message from Our
              <span className="text-[#fbbf24] block">Principal</span>
            </h2>

            {/* Glass Card */}
            <div className="glass-dark rounded-3xl p-8 md:p-10">
              <Quote className="w-10 h-10 text-[#fbbf24] mb-6 opacity-50" />
              
              <p className="text-lg text-white/90 leading-relaxed mb-6">
                Education is not just about academic excellence, but about nurturing 
                complete individuals who can contribute positively to society. At Advance 
                Innovator School System, we believe every child holds infinite potential.
              </p>
              
              <p className="text-white/80 leading-relaxed mb-8">
                Our mission is to provide a safe, stimulating environment where children 
                can discover their strengths, build confidence, and develop the skills 
                they need to become tomorrow&apos;s leaders. Together with parents, we create 
                a foundation for lifelong success.
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="w-12 h-1 rounded-full gradient-accent" />
                <p className="text-white/60 text-sm italic">
                  &ldquo;Empowering minds, building futures&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
