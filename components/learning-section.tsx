'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Lightbulb, BookOpen, Heart, Shield } from 'lucide-react'

const learningItems = [
  {
    icon: Lightbulb,
    title: 'Creative Learning',
    description: 'Encouraging innovative thinking and problem-solving skills through hands-on activities.',
    gradient: 'from-[#fbbf24] to-[#f59e0b]',
  },
  {
    icon: BookOpen,
    title: 'Strong Academics',
    description: 'A rigorous curriculum that builds a solid foundation in all core subjects.',
    gradient: 'from-[#2563eb] to-[#1e40af]',
  },
  {
    icon: Heart,
    title: 'Confidence Building',
    description: 'Nurturing self-esteem and encouraging students to express themselves freely.',
    gradient: 'from-[#ec4899] to-[#db2777]',
  },
  {
    icon: Shield,
    title: 'Respect & Discipline',
    description: 'Teaching values that shape character and prepare students for life.',
    gradient: 'from-[#10b981] to-[#059669]',
  },
]

export function LearningSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden bg-[#f8fafc]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-[#2563eb]/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gradient-to-br from-[#fbbf24]/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#2563eb]/10 text-[#2563eb] text-sm font-medium mb-6">
            Chapter Four
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-[#0f172a] leading-tight mb-6">
            The Learning Experience
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Our approach combines academic excellence with character development to prepare 
            students for a successful future.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {learningItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative h-full bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                {/* Gradient Border Glow Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10`} />
                <div className="absolute inset-[1px] bg-white rounded-2xl" />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="font-heading font-semibold text-xl text-[#0f172a] mb-3">
                    {item.title}
                  </h3>
                  
                  <p className="text-[#64748b] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Hover accent line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
