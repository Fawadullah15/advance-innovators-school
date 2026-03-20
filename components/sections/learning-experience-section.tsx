'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Lightbulb, BookOpen, Star, Heart } from 'lucide-react'

const experiences = [
  {
    icon: Lightbulb,
    title: 'Creative Learning',
    description: 'We foster creativity through innovative teaching methods that make learning exciting and memorable.',
    gradient: 'from-[#fbbf24] to-[#f59e0b]',
  },
  {
    icon: BookOpen,
    title: 'Strong Academics',
    description: 'Our rigorous curriculum ensures students build a solid foundation in all core subjects.',
    gradient: 'from-[#2563eb] to-[#1e3a8a]',
  },
  {
    icon: Star,
    title: 'Confidence Building',
    description: 'Through activities and presentations, we help students develop self-confidence and leadership skills.',
    gradient: 'from-[#10b981] to-[#059669]',
  },
  {
    icon: Heart,
    title: 'Respect & Discipline',
    description: 'We instill values of respect, discipline, and responsibility that shape character for life.',
    gradient: 'from-[#ec4899] to-[#be185d]',
  },
]

export function LearningExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-gradient-to-b from-white to-[#f8fafc] overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-[#fbbf24]/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-[#2563eb]/20 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#2563eb]/10 text-[#1e3a8a] text-sm font-semibold mb-6">
            Chapter Four
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-[#0f172a] leading-tight mb-6">
            The Learning{' '}
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-lg text-[#64748b] leading-relaxed">
            Our holistic approach to education nurtures every aspect of a child&apos;s development, 
            preparing them for success in academics and in life.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass rounded-3xl p-8 h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl relative overflow-hidden">
                {/* Gradient Border on Hover */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-xl text-[#0f172a] mb-3">
                  {item.title}
                </h3>
                <p className="text-[#64748b] leading-relaxed">
                  {item.description}
                </p>

                {/* Glow Effect */}
                <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${item.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
