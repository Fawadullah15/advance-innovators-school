'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Address',
    content: 'Itehad Colony, near Jawad Khan Petrol Pump, Lundkhwar, Mardan, KPK, Pakistan',
  },
  {
    icon: Phone,
    title: 'Phone',
    content: '+92 343 7845293'
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'waqassabirkhattak@gmail.com',
    
  },
  {
    icon: Clock,
    title: 'Hours',
    content: 'Mon - sat: 8:00 AM - 3:00 PM',
  },
]

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 md:py-32 bg-[#f8fafc] overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#2563eb]/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-[#fbbf24]/5 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#2563eb]/10 text-[#1e3a8a] text-sm font-semibold mb-6">
            Get in Touch
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-[#0f172a] leading-tight mb-6">
            Contact{' '}
            <span className="gradient-text">Us</span>
          </h2>
          <p className="text-lg text-[#64748b] leading-relaxed">
            Have questions? We&apos;d love to hear from you. Visit us or reach out through any of the channels below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 shadow-lg">
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading font-semibold text-[#0f172a] mb-2">
                  {info.title}
                </h3>
                <p className="text-[#64748b] text-sm leading-relaxed">
                  {info.content}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="glass rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3267.9857168789!2d72.00000001476553!3d34.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDEyJzAwLjAiTiA3MsKwMDAnMDAuMCJF!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '300px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="School Location Map"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>

            {/* Location Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-full shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full gradient-accent animate-pulse" />
                <span className="text-sm font-medium text-[#0f172a]">Lundkhwar, Mardan</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
