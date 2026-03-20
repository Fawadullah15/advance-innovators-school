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
      className="relative py-24 md:py-32 overflow-hidden bg-[#f8fafc]"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#2563eb]/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-[#fbbf24]/10 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/first-step.jpg"
                alt="Child walking into school with parent"
                width={600}
                height={700}
                className="object-cover w-full h-[500px] md:h-[600px]"
              />
              {/* Soft overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/20 to-transparent" />
            </div>
            
            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 md:right-10 glass rounded-2xl p-6 shadow-xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center">
                  <span className="text-2xl font-heading font-bold text-[#0f172a]">5+</span>
                </div>
                <div>
                  <p className="text-sm text-[#64748b]">Years of</p>
                  <p className="font-heading font-semibold text-[#0f172a]">Excellence</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#2563eb]/10 text-[#2563eb] text-sm font-medium mb-6">
              Chapter One
            </span>
            
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-[#0f172a] leading-tight mb-6">
              A Child&apos;s
              <span className="gradient-text block">First Step</span>
            </h2>
            
            <p className="text-lg text-[#64748b] leading-relaxed mb-6">
              Every great journey begins with a single step. At Advance Innovator School System, 
              we understand the trust you place in us when you hand your child&apos;s future into our care.
            </p>
            
            <p className="text-lg text-[#64748b] leading-relaxed mb-8">
              From that very first morning when little hands hold yours tight, to the confident 
              stride of a student ready to embrace the world, we walk beside them every step of the way.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white shadow-md">
                <div className="w-3 h-3 rounded-full bg-[#2563eb]" />
                <span className="text-[#0f172a] font-medium">Safe Environment</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white shadow-md">
                <div className="w-3 h-3 rounded-full bg-[#fbbf24]" />
                <span className="text-[#0f172a] font-medium">Nurturing Care</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white shadow-md">
                <div className="w-3 h-3 rounded-full bg-[#10b981]" />
                <span className="text-[#0f172a] font-medium">Strong Foundation</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
