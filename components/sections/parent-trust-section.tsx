'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const stats = [
  { value: 200, suffix: '+', label: 'Happy Students' },
  { value: 10, suffix: '+', label: 'Qualified Teachers' },
  { value: 2, suffix: '+', label: 'Years Serving' },
]

const testimonials = [
  {
    name: 'Ahmed Khan',
    role: 'Parent of 2 Children',
    content: 'Advance Innovator has transformed my children. They come home excited about learning every day. The teachers truly care.',
    rating: 5,
  },
  {
    name: 'Fatima Bibi',
    role: 'Parent',
    content: 'The combination of academics and Islamic values is exactly what we were looking for. My daughter has grown in confidence and faith.',
    rating: 5,
  },
  {
    name: 'Muhammad Ali',
    role: 'Parent of 3 Children',
    content: 'All three of my children attend this school. The discipline and respect they teach is remarkable. Highly recommended!',
    rating: 5,
  },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <span ref={ref} className="font-heading font-bold text-4xl md:text-5xl text-white">
      {count}{suffix}
    </span>
  )
}

export function ParentTrustSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Dark Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a]" />
      
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#fbbf24]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#2563eb]/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-[#fbbf24] text-sm font-semibold mb-6">
            Chapter Seven
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-6">
            Trusted by{' '}
            <span className="text-[#fbbf24]">Parents</span>
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            Join hundreds of families who have chosen us to nurture their children&apos;s future.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-3 gap-6 md:gap-12 mb-20"
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="text-white/60 mt-2">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
              className="glass-dark rounded-3xl p-6 md:p-8 relative"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-[#fbbf24]/40 mb-4" />

              {/* Content */}
              <p className="text-white/90 leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#fbbf24] fill-[#fbbf24]" />
                ))}
              </div>

              {/* Author */}
              <div>
                <p className="font-heading font-semibold text-white">
                  {testimonial.name}
                </p>
                <p className="text-sm text-white/60">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
