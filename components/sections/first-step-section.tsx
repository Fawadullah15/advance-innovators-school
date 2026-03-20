'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

export function FirstStepSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#fbbf24]/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-[#2563eb]/10 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/first-step.jpg"
                alt="Child holding parent's hand walking to school"
                fill
                className="object-cover"
              />
              {/* Soft Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/20 to-transparent" />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 gradient-accent rounded-3xl -z-10 opacity-40" />
            <div className="absolute -top-6 -left-6 w-32 h-32 gradient-primary rounded-2xl -z-10 opacity-30" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="lg:pl-8"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-[#fbbf24]/10 text-[#1e3a8a] text-sm font-semibold mb-6">
              Chapter One
            </span>
            
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-[#0f172a] leading-tight mb-6">
              A Child&apos;s{' '}
              <span className="gradient-text">First Step</span>
            </h2>
            
            <p className="text-lg text-[#64748b] leading-relaxed mb-6">
              Every great journey begins with a single step. At Advance Innovator School System, 
              we understand the importance of that first moment when a child leaves the comfort 
              of home and steps into a world of endless possibilities.
            </p>
            
            <p className="text-lg text-[#64748b] leading-relaxed mb-8">
              Our nurturing environment welcomes each child with warmth, ensuring their first 
              educational experience is filled with wonder, safety, and the joy of discovery. 
              We become partners with parents in shaping confident, capable young minds.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="glass px-6 py-4 rounded-2xl">
                <span className="block text-2xl font-heading font-bold text-[#1e3a8a]">200+</span>
                <span className="text-sm text-[#64748b]">Happy Students</span>
              </div>
              <div className="glass px-6 py-4 rounded-2xl">
                <span className="block text-2xl font-heading font-bold text-[#1e3a8a]">2+</span>
                <span className="text-sm text-[#64748b]">Years of Trust</span>
              </div>
              <div className="glass px-6 py-4 rounded-2xl">
                <span className="block text-2xl font-heading font-bold text-[#1e3a8a]">100%</span>
                <span className="text-sm text-[#64748b]">Parent Satisfaction</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
