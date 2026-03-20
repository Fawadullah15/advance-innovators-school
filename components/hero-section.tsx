'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const logoWatermarkRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect on scroll
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: 30,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // Logo watermark fade
      if (logoWatermarkRef.current) {
        gsap.fromTo(
          logoWatermarkRef.current,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 0.08,
            scale: 1,
            duration: 2,
            ease: 'power2.out',
            delay: 0.5,
          }
        )
      }
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div ref={imageRef} className="absolute inset-0 -top-20">
        <Image
          src="/images/hero-classroom.jpg"
          alt="Children learning in a bright classroom"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a]/70 via-[#1e3a8a]/50 to-[#0f172a]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a8a]/40 to-transparent" />
      </div>

      {/* Faded Logo Watermark */}
      <div
        ref={logoWatermarkRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0"
      >
        <div className="text-white font-heading font-bold text-[20vw] leading-none tracking-tighter select-none">
          AISS
        </div>
      </div>

      {/* Floating Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-[#fbbf24]/30 to-[#fde68a]/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-[#2563eb]/30 to-[#1e3a8a]/20 rounded-full blur-3xl animate-float-delayed" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-br from-[#fde68a]/20 to-transparent rounded-full blur-3xl animate-float-delayed" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block px-5 py-2 rounded-full glass text-[#0f172a] text-sm font-medium mb-6"
          >
            Welcome to Excellence
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight tracking-tight mb-6"
          >
            <span className="block">Advance Innovator</span>
            <span className="block text-[#fbbf24]">School System</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Where young minds grow with knowledge, discipline, and confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="#admissions"
              className="px-8 py-4 rounded-full gradient-accent text-[#0f172a] font-semibold text-lg shadow-2xl hover:shadow-[#fbbf24]/25 transition-all hover:scale-105 animate-pulse-glow"
            >
              Admissions Open
            </Link>
            <Link
              href="#about"
              className="px-8 py-4 rounded-full glass text-white font-semibold text-lg hover:bg-white/20 transition-all"
            >
              Explore School
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <Link href="#about" className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors">
          <span className="text-sm font-medium">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  )
}
