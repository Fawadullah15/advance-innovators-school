'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { HandHeart, Users, Shield } from 'lucide-react'

const values = [
  {
    icon: HandHeart,
    title: 'Patience & Kindness',
    description: 'Teaching children to be patient and kind in all their interactions.',
  },
  {
    icon: Users,
    title: 'Unity & Brotherhood',
    description: 'Fostering a sense of community and care for one another.',
  },
  {
    icon: Shield,
    title: 'Honesty & Integrity',
    description: 'Building character through truthfulness and strong moral principles.',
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
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-[#fbbf24]/10 text-[#1e3a8a] text-sm font-semibold mb-6">
              Chapter Five
            </span>
            
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-[#0f172a] leading-tight mb-6">
              Islamic &{' '}
              <span className="gradient-text">Moral Values</span>
            </h2>
            
            <p className="text-lg text-[#64748b] leading-relaxed mb-10">
              We believe that true education goes beyond academics. Our curriculum integrates 
              Islamic teachings and moral values, helping children develop into compassionate, 
              responsible individuals who contribute positively to society.
            </p>

            {/* Values List */}
            <div className="space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center flex-shrink-0 shadow-lg">
                    <value.icon className="w-6 h-6 text-[#0f172a]" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg text-[#0f172a] mb-1">
                      {value.title}
                    </h3>
                    <p className="text-[#64748b]">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/islamic-values.jpg"
                alt="Students in prayer"
                fill
                className="object-cover"
              />
              
              {/* Golden Light Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#fbbf24]/30 via-transparent to-[#fbbf24]/10" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-8 -left-8 w-48 h-48 gradient-primary rounded-3xl -z-10 opacity-20" />
            <div className="absolute -top-8 -right-8 w-32 h-32 gradient-accent rounded-2xl -z-10 opacity-40" />
            
            {/* Floating Quote Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-6 -left-6 md:left-6 glass px-6 py-4 rounded-2xl shadow-xl max-w-xs"
            >
              <p className="text-sm text-[#0f172a] italic">
                &ldquo;The best among you are those who have the best manners and character.&rdquo;
              </p>
              <p className="text-xs text-[#64748b] mt-2">- Prophet Muhammad (PBUH)</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
