'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const facilities = [
  {
    src: '/images/colorful-classroom.jpg',
    title: 'Quiet Classrooms',
    description: 'Bright, spacious rooms with modern learning aids',
  },
  {
    src: '/images/playground.jpg',
    title: 'Play Areas',
    description: 'Safe outdoor spaces for physical activities',
  },
  {
    src: '/images/library.jpg',
    title: 'Library',
    description: 'Rich collection of books for all age groups',
  },
  {
    src: '/images/activity-space.jpg',
    title: 'Activity Rooms',
    description: 'Dedicated spaces for arts and extracurricular activities',
  },
]

export function FacilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (scrollContainerRef.current && window.innerWidth >= 1024) {
        const scrollWidth = scrollContainerRef.current.scrollWidth - scrollContainerRef.current.offsetWidth

        gsap.to(scrollContainerRef.current, {
          x: -scrollWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${scrollWidth}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-0 lg:min-h-screen overflow-hidden bg-[#f8fafc]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-[#2563eb]/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-gradient-to-br from-[#fbbf24]/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative lg:h-screen lg:flex lg:flex-col lg:justify-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 px-6 pt-12 lg:pt-0"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#10b981]/10 text-[#059669] text-sm font-medium mb-6">
            Chapter Six
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-[#0f172a] leading-tight mb-4">
            Our Facilities
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            State-of-the-art infrastructure designed for optimal learning and development.
          </p>
        </motion.div>

        {/* Horizontal Scroll Container (Desktop) / Grid (Mobile) */}
        <div
          ref={scrollContainerRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 lg:flex lg:gap-8 lg:px-20"
        >
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex-shrink-0 lg:w-[400px]"
            >
              <div className="relative h-[300px] lg:h-[400px] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={facility.src}
                  alt={facility.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/30 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="font-heading font-semibold text-xl text-white mb-2 group-hover:text-[#fbbf24] transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {facility.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
