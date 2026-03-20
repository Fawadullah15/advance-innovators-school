'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const classroomImages = [
  {
    src: '/images/classroom-reading.jpg',
    alt: 'Children reading together',
    title: 'Collaborative Learning',
  },
  {
    src: '/images/classroom-drawing.jpg',
    alt: 'Students doing art activities',
    title: 'Creative Expression',
  },
  {
    src: '/images/teacher-helping.jpg',
    alt: 'Teacher helping student',
    title: 'Personal Attention',
  },
  {
    src: '/images/colorful-classroom.jpg',
    alt: 'Modern colorful classroom',
    title: 'Inspiring Spaces',
  },
]

export function ClassroomsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      id="classrooms"
      className="relative py-24 md:py-32 bg-gradient-to-b from-[#f8fafc] to-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#2563eb]/5 to-[#fbbf24]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#2563eb]/10 text-[#1e3a8a] text-sm font-semibold mb-6">
            Chapter Two
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-[#0f172a] leading-tight mb-6">
            Our{' '}
            <span className="gradient-text">Specialities</span>
          </h2>
          <p className="text-lg text-[#64748b] leading-relaxed">
            Step into spaces designed to inspire. Our classrooms are carefully crafted 
            environments where curiosity is celebrated and learning comes alive.
          </p>
        </motion.div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {classroomImages.map((image, index) => (
            <motion.div
              key={image.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg cursor-pointer"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/80 via-[#1e3a8a]/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-heading font-semibold text-xl text-white">
                  {image.title}
                </h3>
              </div>

              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#fbbf24]/20 to-[#2563eb]/20 blur-xl" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
