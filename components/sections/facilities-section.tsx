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
    description: 'Bright, spacious rooms equipped for effective learning',
  },
  {
    src: '/images/playground.jpg',
    title: 'Safe Playground',
    description: 'Outdoor play area for physical activity and fun',
  },
  {
    src: '/images/library.jpg',
    title: 'Computer Labs',
    description: 'A best Computer lab to attach our kids with modern world',
  },
  {
    src: '/images/activity-room.jpg',
    title: 'Activity Spaces',
    description: 'Dedicated areas for arts, crafts, and group activities',
  },
]

export function FacilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (scrollContainerRef.current && window.innerWidth >= 1024) {
        const scrollWidth = scrollContainerRef.current.scrollWidth - window.innerWidth + 200

        gsap.to(scrollContainerRef.current, {
          x: -scrollWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${scrollWidth}`,
            pin: true,
            scrub: 1,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-gradient-to-b from-[#f8fafc] to-white overflow-hidden lg:h-screen lg:py-0 lg:flex lg:items-center"
    >
      <div className="w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12 px-6"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#2563eb]/10 text-[#1e3a8a] text-sm font-semibold mb-6">
            Chapter Six
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-[#0f172a] leading-tight mb-6">
            Our{' '}
            <span className="gradient-text">Facilities</span>
          </h2>
          <p className="text-lg text-[#64748b] leading-relaxed">
            We provide safe, modern facilities designed to support every aspect of your child&apos;s growth and development.
          </p>
        </motion.div>

        {/* Horizontal Scroll Container (Desktop) / Grid (Mobile) */}
        <div
          ref={scrollContainerRef}
          className="px-6 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:flex lg:gap-8 lg:pl-[10vw]"
        >
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group lg:flex-shrink-0 lg:w-[400px]"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg">
                <Image
                  src={facility.src}
                  alt={facility.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/40 to-transparent" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading font-semibold text-xl text-white mb-2">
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
