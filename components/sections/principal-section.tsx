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
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-[#fbbf24]/15 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-br from-[#2563eb]/10 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#fbbf24]/10 text-[#1e3a8a] text-sm font-semibold mb-6">
            Chapter Three
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-[#0f172a] leading-tight">
            Message from{' '}
            <span className="gradient-text">Our Principal</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Principal Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="relative max-w-sm mx-auto lg:mx-0">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/principal.jpg"
                  alt="Engr Waqas Sabir Khattak - Principal"
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Name Card */}
              <div className="absolute -bottom-6 -right-6 glass px-6 py-4 rounded-2xl shadow-xl">
                <p className="font-heading font-bold text-[#0f172a]">Engr Waqas Sabir Khattak</p>
                <p className="text-sm text-[#64748b]">Principal & Founder</p>
              </div>

              {/* Decorative */}
              <div className="absolute -top-4 -left-4 w-24 h-24 gradient-accent rounded-2xl -z-10 opacity-40" />
            </div>
          </motion.div>

          {/* Message Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-3xl p-8 md:p-10 relative">
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8 w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center shadow-lg">
                <Quote className="w-6 h-6 text-white" />
              </div>

              <div className="pt-4">
                <p className="text-lg md:text-xl text-[#0f172a] leading-relaxed mb-6 italic">
                  &ldquo;Education is not merely about filling minds with knowledge; it is about 
                  nurturing souls, building character, and preparing our children to become 
                  the leaders and innovators of tomorrow.&rdquo;
                </p>
                
                <p className="text-[#64748b] leading-relaxed mb-6">
                  At Advance Innovator School System, we believe every child is unique and 
                  possesses unlimited potential. Our mission is to provide a safe, nurturing, 
                  and stimulating environment where children can discover their talents, 
                  develop their abilities, and grow into confident individuals.
                </p>

                <p className="text-[#64748b] leading-relaxed">
                  We combine modern educational methods with timeless values, ensuring our 
                  students excel academically while developing strong moral foundations. 
                  Together with dedicated teachers and supportive parents, we are shaping 
                  the future, one child at a time.
                </p>
              </div>

              {/* Decorative gradient border */}
              <div className="absolute inset-0 rounded-3xl p-[1px] -z-10 bg-gradient-to-br from-[#fbbf24]/30 via-transparent to-[#2563eb]/30" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
